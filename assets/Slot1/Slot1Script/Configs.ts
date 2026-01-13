//import SPUtils from "../../Lobby/LobbyScript/Script/common/SPUtils";
import VersionConfig from "./VersionConfig";
import Http from "./Http";
namespace Configs {
    export class Login {
        static UserId: number = 0;
        static Username: string = "";
        static Password: string = "";

        static clear() {
            this.UserId = 0;
            this.Username = "";
            this.Password = "";
        }

    }   
    export class App {
        // 43.128.27.35
        //public static IS_LOCAL = !CC_JSB;
		public static IS_LOCAL = true;
        public static IS_PRO = true;
        static API: string = "";
		static API2: string = "";
		static APIROY: string = "";
		static options = {
            rememberUpgrade:true,
            transports: ['websocket'],
            secure:true, 
            rejectUnauthorized: false,
            reconnection: true,
            autoConnect: true,
            auth:{
                token:""
            }
        }
        static VERSION_APP = "1.0.0"

        static GameName = {
        }
        static readonly HOST_SLOT = {

            host: "",
            port: 443
        };
        static readonly SERVER_CONFIG = {
        };
        static readonly CASHOUT_CARD_CONFIG = {
        }
        static readonly HOST_SOCKJS = "";
        static readonly SOCKJS_LOGIN = "";

        static readonly nameKeyBank = { "VCB": 0, "TCB": 1, "VIB": 2, "VPB": 3 };
        static BILLING_CONF: any;

        static getServerConfig() {
        }


        static init() {
            //  cc.log("init config vao day casi sakdjas");
            switch (VersionConfig.ENV) {

                case VersionConfig.ENV_DEV:

                    this.API = "https://iportal." + VersionConfig.DOMAIN_DEV + "/api";
                    //  cc.log(VersionConfig.ENV);
                    break;
                case VersionConfig.ENV_PROD:

                    this.API = "https://iportal." + VersionConfig.DOMAIN_PRO + "/api";
                    //  cc.log(VersionConfig.ENV);
                    break;
                default:
                    this.API = "https://iportal." + VersionConfig.DOMAIN_DEV + "/api";
                    break;
            }
        }
    }
    export class GameId {


        static getGameName(gameId: number): string {
            switch (gameId) {
            }
            return "Unknow";
        }
    }

    export class Payment {
        static Deposit = null;
    }
    export class EventFirebase {
        static readonly ADD_PAYMENT_INFO = "add_payment_info"
        static readonly ADD_TO_CART = "add_to_cart"
        static readonly ADD_TO_WISHLIST = "add_to_wishlist"
        static readonly APP_OPEN = "app_open"
        static readonly BEGIN_CHECKOUT = "begin_checkout"
        static readonly CAMPAIGN_DETAILS = "campaign_details"
        static readonly ECOMMERCE_PURCHASE = "ecommerce_purchase"
        static readonly GENERATE_LEAD = "generate_lead"
        static readonly JOIN_GROUP = "join_group"
        static readonly LEVEL_UP = "level_up"
        static readonly LOGIN = "login"
        static readonly POST_SCORE = "post_score"
        static readonly PRESENT_OFFER = "present_offer"
        static readonly PURCHASE_REFUND = "purchase_refund"
        static readonly SEARCH = "search"
        static readonly SELECT_CONTENT = "select_content"
        static readonly SHARE = "share"
        static readonly SIGN_UP = "sign_up"
        static readonly SPEND_VIRTUAL_CURRENCY = "spend_virtual_currency"
        static readonly TUTORIAL_BEGIN = "tutorial_begin"
        static readonly TUTORIAL_COMPLETE = "tutorial_complete"
        static readonly UNLOCK_ACHIEVEMENT = "unlock_achievement"
        static readonly VIEW_ITEM = "view_item"
        static readonly VIEW_ITEM_LIST = "view_item_list"
        static readonly VIEW_SEARCH_RESULTS = "view_search_results"
        static readonly EARN_VIRTUAL_CURRENCY = "earn_virtual_currency"
        static readonly REMOVE_FROM_CART = "remove_from_cart"
        static readonly CHECKOUT_PROGRESS = "checkout_progress"
        static readonly SET_CHECKOUT_OPTION = "set_checkout_option"
    }
    export class ParamsFireBase {
        static readonly ACHIEVEMENT_ID = "achievement_id"
        static readonly CHARACTER = "character"
        static readonly TRAVEL_CLASS = "travel_class"
        static readonly CONTENT_TYPE = "content_type"
        static readonly CURRENCY = "currency"
        static readonly COUPON = "coupon"
        static readonly START_DATE = "start_date"
        static readonly END_DATE = "end_date"
        static readonly FLIGHT_NUMBER = "flight_number"
        static readonly GROUP_ID = "group_id"
        static readonly ITEM_CATEGORY = "item_category"
        static readonly ITEM_ID = "item_id"
        static readonly ITEM_LOCATION_ID = "item_location_id"
        static readonly ITEM_NAME = "item_name"
        static readonly LOCATION = "location"
        static readonly LEVEL = "level"
        static readonly SIGN_UP_METHOD = "sign_up_method"
        static readonly NUMBER_OF_NIGHTS = "number_of_nights"
        static readonly NUMBER_OF_PASSENGERS = "number_of_passengers"
        static readonly NUMBER_OF_ROOMS = "number_of_rooms"
        static readonly DESTINATION = "destination"
        static readonly ORIGIN = "origin"
        static readonly PRICE = "price"
        static readonly QUANTITY = "quantity"
        static readonly SCORE = "score"
        static readonly SHIPPING = "shipping"
        static readonly TRANSACTION_ID = "transaction_id"
        static readonly SEARCH_TERM = "search_term"
        static readonly TAX = "tax"
        static readonly VALUE = "value"
        static readonly VIRTUAL_CURRENCY_NAME = "virtual_currency_name"
        static readonly CAMPAIGN = "campaign"
        static readonly SOURCE = "source"
        static readonly MEDIUM = "medium"
        static readonly TERM = "term"
        static readonly CONTENT = "content"
        static readonly ACLID = "aclid"
        static readonly CP1 = "cp1"
        static readonly ITEM_BRAND = "item_brand"
        static readonly ITEM_VARIANT = "item_variant"
        static readonly ITEM_LIST = "item_list"
        static readonly CHECKOUT_STEP = "checkout_step"
        static readonly CHECKOUT_OPTION = "checkout_option"
        static readonly CREATIVE_NAME = "creative_name"
        static readonly CREATIVE_SLOT = "creative_slot"
        static readonly AFFILIATION = "affiliation"
        static readonly INDEX = "index"
        static readonly METHOD = "method"
    }
    export class ParamType {
        static readonly STRING = "String"
        static readonly DOUBLE = "Double"
    }

}
export default Configs;
Configs.App.init();

//acc test: Bright111/admin123 bright/123456