import GamaConnector from '../simulation/GamaConnector';
import PlayerManager from '../Multiplayer/PlayerManager';
import ModelManager from '../simulation/ModelManager';
import type { JsonPlayerAsk, JsonOutput } from "./Constants";
import { getLogger } from "./logger";

const logger = getLogger(["core", "Controller"]);
const ENV_GAMALESS = process.env.ENV_GAMALESS === 'true';

export class Controller {
    model_manager: ModelManager;
    player_manager: PlayerManager;
    gama_connector!: GamaConnector;

    constructor() {
        this.model_manager = new ModelManager(this);
        this.player_manager = new PlayerManager(this);
        if (ENV_GAMALESS) {
            logger.info("Web platform launched in 'Gamaless' mode")
        } else {
            this.gama_connector = new GamaConnector(this);
        }
    }

    async initialize() {
        // Initialize components
    }

    async restart() {
        this.player_manager.close();
        if (!ENV_GAMALESS) {
            this.gama_connector.close();
        }

        this.player_manager = new PlayerManager(this);
        if (!ENV_GAMALESS) {
            this.gama_connector = new GamaConnector(this);
        }

        await this.initialize();
    }

    /*
    =============================
        MODEL MANAGER
    =============================
     */

    getSimulationInformations(): string {
        return this.model_manager.getCatalogListJSON();
    }

    /*
    =============================
        PLAYER SERVER
    =============================
     */

    broadcastSimulationOutput(json_output: JsonOutput) {
        this.player_manager.broadcastSimulationOutput(json_output);
    }

    /*
    =============================
        GAMA CONNECTOR
    =============================
     */

    addInGamePlayer(id_player: string) {
        this.gama_connector.addInGamePlayer(id_player);
    }

    purgePlayer(id_player: string) {
        logger.debug(`Remove player ${id_player}`);

        // Remove from GAMA
        this.gama_connector.removeInGamePlayer(id_player);
        // Remove from connected list
        this.player_manager.removePlayer(id_player);
    }

    sendExpression(id_player: string, expr: string) {
        this.gama_connector.sendExpression(id_player, expr);
    }

    sendAsk(json: JsonPlayerAsk) {
        this.gama_connector.sendAsk(json);
    }

    loadExperiment(filepath? : string, exp_name? : string){
        this.gama_connector.jsonLoadExperiment(filepath, exp_name)
    }

    launchExperiment() {
        this.gama_connector.launchExperiment();
        const interval = setInterval(() => {
            if (!['NONE', "NOTREADY"].includes(this.gama_connector.jsonGamaState.experiment_state)) {
                clearInterval(interval);
                this.player_manager.addEveryPlayer();
            }
        }, 100);
    }

    stopExperiment() {
        this.gama_connector.stopExperiment();
        this.player_manager.removeAllPlayer();
    }

    pauseExperiment(callback?: () => void) {
        this.gama_connector.pauseExperiment(callback);
    }

    resumeExperiment() {
        this.gama_connector.resumeExperiment();
    }

    connectGama() {
        // Connection handled in GamaConnector constructor
    }

    notifyMonitor() {
        // Monitor state changes
    }
}

export default Controller;
