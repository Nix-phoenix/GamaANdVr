import uWS from 'uWebSockets.js';
import type { TemplatedApp } from 'uWebSockets.js';
import type {JsonPlayer, JsonOutput, PlayerState, Player, JsonPlayerAsk} from "../core/Constants";
import Controller from "../core/Controller";
import {clearInterval} from "node:timers";
import {getLogger} from "../core/logger";

// const _ENV_EXTRA_VERBOSE = process.env.ENV_EXTRA_VERBOSE === 'true';
const ENV_AGGRESSIVE_DISCONNECT = process.env.ENV_AGGRESSIVE_DISCONNECT === 'true';


// Override the log function
const logger= getLogger(["multi", "PlayerManager"]);

class PlayerManager {
    controller: Controller;
    webSocketServer: TemplatedApp;
    playerList: Map<string, Player>;

    constructor(controller: Controller) {
        this.controller = controller;
        this.playerList = new Map<string, Player>()

        this.webSocketServer = uWS.App(
        ).listen(Number(process.env.HEADSET_WS_PORT), (token) => {
            if (token) {
                logger.info(`Creating monitor server on: ws://0.0.0.0:${Number(process.env.HEADSET_WS_PORT)}`);
                logger.debug("{token}", {token});
            } else {
                logger.error(`Failed to listen on the specified port ${process.env.HEADSET_WS_PORT}`);
            }
        }).ws('/*', {
            // Server doesn't compress yet
            // WebSocketSharp (Unity side) doesn't support deflating messages
            // https://github.com/sta/websocket-sharp/issues/580
            //: (uWS.SHARED_COMPRESSOR | uWS.SHARED_DECOMPRESSOR),

            open: (ws) => {
                const playerWsId: string = Buffer.from(ws.getRemoteAddressAsText()).toString();

                // Check if known player or not
                if ( this.playerList.has(playerWsId) ) {
                    const player: Player = this.playerList.get( playerWsId )!;

                    logger.info(`Reconnecting player of id ${player.id}`);
                    player.ws = ws;
                    player.connected = true;
                    player.is_alive = true;
                    player.date_connection = `${new Date().getHours().toString().padStart(2, '0')}:${new Date().getMinutes().toString().padStart(2, '0')}`;


                    // Add in simulation if game already started and player is reconnecting
                    if (!player.in_game) {
                        this.addPlayerConnection(playerWsId, true);
                    }

                    // Restart ping interval
                    player.timeout = setInterval(() => this.sendHeartbeat(playerWsId), player.ping_interval);

                    // Update new version of player
                    this.playerList.set( playerWsId, player );

                    this.notifyPlayerChange(playerWsId);
                } else {
                    logger.debug(`New ws connection from ${playerWsId}, waiting for connection message...`);
                    logger.trace(ws.toString());
                }
            },
            // ======================================

            message: (ws, message) => {
                const playerIP = Buffer.from(ws.getRemoteAddressAsText()).toString();
                const jsonPlayer: JsonPlayer = JSON.parse(Buffer.from(message).toString());

                // Alive as received any message
                if (this.playerList.has(playerIP))
                    this.playerList.get(playerIP)!.is_alive = true;

                switch (jsonPlayer.type) {
                    case "pong":
                        this.playerList.get(playerIP)!.is_alive = true;
                        break;

                    case "ping":
                        this.sendMessageByWs(playerIP, {
                            type: "pong",
                            id: jsonPlayer.id
                        });
                        break;

                    case "connection":
                        if ( ! this.playerList.has(playerIP) ) {
                            logger.info('New connection of the player of id ' + jsonPlayer.id);
                            // Create new player in the list

                            this.playerList.set(playerIP, {
                                id: jsonPlayer.id,
                                ws: ws,
                                ping_interval: jsonPlayer.heartbeat || 5000,
                                is_alive: true,
                                connected: false,
                                in_game: false,
                                date_connection: "",
                            })

                            this.addPlayerConnection(playerIP, true);

                            // Trigger heartbeat
                            this.playerList.get(playerIP)!.timeout = setInterval(() => this.sendHeartbeat(playerIP), jsonPlayer.heartbeat || 5000);

                            this.notifyPlayerChange(playerIP);
                        } // Reconnection managed on WS opening
                        break;

                    // case "restart":
                    //     // Restart the headset logic
                    //     break;

                    case "expression":
                        logger.trace(`[PLAYER ${this.playerList.get(playerIP)!.id}] Sent expression: {json}`, {json: jsonPlayer.expr });
                        this.controller.sendExpression(this.playerList.get(playerIP)!.id, jsonPlayer.expr!);
                        break;

                    case "ask":
                        const askJsonPlayer: JsonPlayerAsk = JSON.parse(Buffer.from(message).toString());
                        logger.trace(`[PLAYER ${this.playerList.get(playerIP)!.id}] Sent expression: {json}`, {json: askJsonPlayer });
                        this.controller.sendAsk(askJsonPlayer);
                        break;

                    case "disconnect_properly":
                        ws.end(1000, playerIP);
                        this.controller.purgePlayer(this.playerList.get(playerIP)!.id);
                        break;

                    default:
                        logger.warn(`The last message received from ${this.playerList.get(playerIP)!.id} had an unknown type\n{json}`, {json: jsonPlayer});
                }

                // Client is alive as he just communicated
                if (this.playerList.has(playerIP))
                    this.playerList.get(playerIP)!.is_alive = true;
            },

            // ======================================

            close: (ws, code: number, message) => {
                let playerIP!: string;
                try {
                    playerIP = this.getIndexByPlayerWs(ws)!;
                } catch (e) {
                    logger.warn("Can't find player from websocket, trying fallback method...")
                    logger.trace("{e}", {e});
                    try {
                        playerIP = Buffer.from(ws.getRemoteAddressAsText()).toString();
                    } catch (e) {
                        playerIP = Buffer.from(message).toString();
                    }
                }

                if (playerIP == "" || playerIP == undefined)
                    logger.error("Can't find which WebSocket been closed...");
                else try {
                    logger.info(`Connection closed with ${this.playerList.get(playerIP)!.id} - ${playerIP}.\n\tCode: ${code}`);
                    (code != 1000) ? logger.info(`, Reason: ${Buffer.from(message).toString()}`) : "";

                    logger.debug("Flagging player as disconnected");
                    this.playerList.get(playerIP)!.connected = false;
                    clearInterval(this.playerList.get(playerIP)!.timeout);

                } catch (err) {
                    logger.error('Error during close handling: {err}', {err});
                }

                // Handle specific close codes
                switch (code) {
                    case 1003:
                        logger.error(`[Err ${code}] Unsupported data sent by the client.\nMessage: {message}`, {message});
                        break;

                    case 1006:
                        logger.error(`[Err ${code}] Abnormal websocket closure with message: ${Buffer.from(message).toString()}`);
                        break;

                    case 1009:
                        logger.error(`[Err ${code}] Message too big!`);
                        if (message) {
                            try {
                                logger.error(`${playerIP} - Message: ${Buffer.from(message).toString()}`);
                                if (typeof message.byteLength !== 'undefined') {
                                    logger.error(`Message size: ${message.byteLength} bytes`);
                                }
                            } catch {}
                        }
                        break;

                    case 1005:
                        logger.warn(`[Err ${code}] Closed without reason; the game probably been closed in Unity IDE`);
                        break;

                    default:
                        if (code !== 1000) // 1000 = Normal Closure
                            logger.error(`[Err ${code}] Unexpected closure`);
                        else
                            logger.debug('Closing normally');
                }

                this.controller.notifyMonitor();
            }
        });
    }

    // Getters
    getIndexByPlayerId(id: string): string | undefined {
        let toReturn = undefined;
        for (const [key, player] of this.playerList) {
            if (player.id === id) {
                toReturn = key;
                break;
            }
        }
        if (toReturn == undefined) logger.error(`Cannot find player with ID ${id}}`);

        return toReturn;
    }

    getIndexByPlayerWs(ws: uWS.WebSocket<unknown>): string | undefined {
        let toReturn = undefined;
        for (const [key, player] of this.playerList) {
            if (player.ws === ws) {
                toReturn = key;
                break;
            }
        }
        if (toReturn == undefined) logger.error(`Cannot find player with WS ${ws}`);

        return toReturn;
    }

    getPlayerState(playerWsId: string): PlayerState|void {
        if (this.playerList.has(playerWsId)){
            const player: Player = this.playerList.get(playerWsId)!;
            return {connected: player.connected, in_game: player.in_game, date_connection: player.date_connection}
        }
    }

    getPlayerId(playerWsId: string): string|void {
        if (this.playerList.has(playerWsId)){
            return this.playerList.get(playerWsId)!.id;
        }
    }

    getArrayPlayerList() {
        return Object.fromEntries(
            Array.from(this.playerList.entries()).map(
                ([, value]) => [value.id, { ...value, timeout: undefined, ws: undefined }]
            )
        );
    }

    // Managing Player list

    addPlayerConnection(playerWsId: string, connected: boolean) {
        this.playerList.get(playerWsId)!.connected = connected;
        this.playerList.get(playerWsId)!.date_connection = `${new Date().getHours().toString().padStart(2, '0')}:${new Date().getMinutes().toString().padStart(2, '0')}`;

        if ( !['NONE', "NOTREADY"].includes(this.controller.gama_connector.jsonGamaState.experiment_state) ) {
            this.controller.addInGamePlayer(playerWsId);
            this.togglePlayerInGame(playerWsId, true);
        }
    }

    removePlayer(playerWsId: string) {
        const playerIP: string = this.playerList.has(playerWsId) ? playerWsId : this.getIndexByPlayerId(playerWsId)!;

        if ( this.playerList.has(playerIP) ) {
            try {
                this.playerList.get(playerIP)!.ws.end(1000, playerIP);
            } catch (e) {
                logger.warn(`Player ${playerIP} already disconnected`);
            }

            if (ENV_AGGRESSIVE_DISCONNECT) {
                this.playerList.delete(playerIP);
            }
        }
    }

    /**
     * Disconnect every players
     */
    removeAllPlayer() {
        logger.debug("Disconnect every player at once");

        for (const [playerWsId] of this.playerList) {
            this.removePlayer(playerWsId);
        }
    }

    closePlayerWS(playerWsId: string) {
        if(this.playerList.has(playerWsId)){
            this.playerList.get(playerWsId)!.connected = false;
            this.playerList.get(playerWsId)!.ws.end(1000, playerWsId);
        }
    }

    // Interact with Player
    togglePlayerInGame(playerWsId: string, inGame: boolean) {
        const playerIP: string = this.playerList.has(playerWsId) ? playerWsId : this.getIndexByPlayerId(playerWsId)!;

        if (this.playerList.has(playerIP)) {
            this.playerList.get(playerIP)!.in_game = inGame;
            this.notifyPlayerChange(playerIP);
        }
    }

    disableAllPlayerInGame() {
        for (const [playerWsId] of this.playerList) {
            this.togglePlayerInGame(playerWsId, false)
        }
    }

    addEveryPlayer(): void {
        for (const [playerWsId, player] of this.playerList) {
            if (!player.in_game){
                this.controller.gama_connector.addInGamePlayer(playerWsId);
                this.togglePlayerInGame(playerWsId, true);
            }
        }
    }

    /**
     * Automatically send Heartbeat ping message to every player's open websocket
     */
    sendHeartbeat(playerWsId: string): void {
        if(!this.playerList.has(playerWsId) || !this.playerList.get(playerWsId)!.connected) {
            if (this.playerList.has(playerWsId)) clearInterval(this.playerList.get(playerWsId)!.timeout);
            return;
        } else if (!this.playerList.get(playerWsId)!.is_alive) {
            this.closePlayerWS(playerWsId);
            return;
        }

        this.playerList.get(playerWsId)!.is_alive = false;
        try {
            this.sendMessageByWs(playerWsId, { type: "ping" })
        } catch (e) {
            logger.error(`Error sending ping to player`);
        }
    }

    /**
     * Send the json_simulation to the players.
     */
    broadcastSimulationOutput(jsonOutput: JsonOutput) {
        if (!jsonOutput.contents) return;

        try {
            jsonOutput.contents.forEach((element) => {
                element.id.forEach((idPlayer) => {
                    const playerIp: string | undefined = this.getIndexByPlayerId(idPlayer);
                    if (playerIp !== undefined) {
                        const jsonOutputPlayer = {
                            contents: element.contents,
                            type: "json_output"
                        };
                        this.sendMessageByWs(playerIp, jsonOutputPlayer);
                    }
                });
            });
        } catch (exception) {
            logger.error("Failed to broadcast simulation output");
        }
    }

    /**
     * Notifies players about a change in their state
     */
    notifyPlayerChange(playerWsId: string) {
        if (this.playerList.has(playerWsId)) {
            const jsonPlayer: Player = this.playerList.get(playerWsId)!;
            const { ws, timeout, ...newJsonPlayer } = jsonPlayer!;
            const jsonStatePlayer = {
                type: "json_state",
                id_player: jsonPlayer!.id
            };
            this.sendMessageByWs(playerWsId, {...jsonStatePlayer, ...newJsonPlayer});
        }
    }

    /**
     * Send a message to a player via websocket
     */
    sendMessageByWs(playerWsId: string, message: any): number {
        let jsonPlayer!: Player;
        if (this.playerList.has(playerWsId) && this.playerList.get(playerWsId)!.connected )
            jsonPlayer = this.playerList.get(playerWsId)!;
        else
            return -1;

        return jsonPlayer.ws.send(JSON.stringify(message), false, true);
    }

    close() {
        // Notify players that they are removed
        for (const [, value] of this.playerList) {
            this.removePlayer(value.id)
        }

        this.webSocketServer.close();
    }
}

export default PlayerManager;
