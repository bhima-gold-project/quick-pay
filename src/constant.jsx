///////////////////////////STAGING API'S//////////////////
const BASE_URL = "https://bgstaging.bhima.gold/bhimagoldapis/api_db.js";
export const CASHFREEMODE = "sandbox";
export const API_RENEWACCESSTOKEN = `${BASE_URL}/users`;
export const API_THIRDPARTYPAYMENT = `${BASE_URL}/api`;
export const API_THIRDPARTYPAYMENTCONFIRMATION = `${BASE_URL}/api`;
export const API_THIRDPARTYEMIPAYMENT = `${BASE_URL}/api`;
export const HTTP_API_RENEWACCESSTOKEN = `${BASE_URL}/users`;
export const API_SENDOTPFORQUICKPAY =
  "https://jppapi.bhimagold.com/api_db.js/api/Sendotpforquickpay";
export const API_VALIDATEOTP = "https://jppapi.bhimagold.com/api_db.js/api";
export const API_FORGOTMSNO = "https://testapproval.bhima.info/api_db.js/api";
export const API_PAYMENTCHECK = `${BASE_URL}/api`;
export const SERVERDEFAULTPAGE = "http://localhost:3000";
export const TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6InNpIiwicGFzc3dvcmQiOiIxMjMiLCJpYXQiOjE3NzQyNDUzMjgsImV4cCI6MTgwNTc4MTMyOH0.6kTyEwvYoO7Bw4Dtqru__JI2b3-2dUU7WIg7YcMePkQ";

//"build": "CI=false react-scripts build",
//select * from BhimaEcomIntegrationEnvironment  get token

/////////////////////////PRODUCTION API'S//////////////////////////////

// export const CASHFREEMODE = "production"
// export const API_RENEWACCESSTOKEN = "https://bmcapis.bhimagold.com/api_db.js/users"
// export const API_THIRDPARTYPAYMENT = "https://bmcapis.bhimagold.com/api_db.js/api"
// export const API_THIRDPARTYPAYMENTCONFIRMATION = "https://bmcapis.bhimagold.com/api_db.js/api"
// export const API_THIRDPARTYEMIPAYMENT = "https://bmcapis.bhimagold.com/api_db.js/api"
// export const HTTP_API_RENEWACCESSTOKEN = "https://bmcapis.bhimagold.com/api_db.js/users"
// export const API_SENDOTPFORQUICKPAY ="https://bgapis.bhimagold.com/api_db.js/api/Sendotp"
// export const API_VALIDATEOTP = "https://bgapis.bhimagold.com/api_db.js/api"
// export const API_FORGOTMSNO = "https://bmcapis.bhimagold.com/api_db.js/api"
// export const API_PAYMENTCHECK = "https://bmcapis.bhimagold.com/api_db.js/api"
// export const SERVERDEFAULTPAGE = "https://bmc.bhimagold.com"
// export const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6ImJoaW1hZ29sZCIsInBhc3N3b3JkIjoiQmhpbWFAIUAjNCIsImlhdCI6MTc2NDQ4MzUwMCwiZXhwIjoxNzk2MDE5NTAwfQ.QA-Rn5wiXSPyUE25d8dkO7DSR1T2eWZLvfJNj1lZ9Ws"
