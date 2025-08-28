import axios from "axios";

import { config } from "../config/Config";

const packageJson = require("../../package.json");

export const invokeApi = async (url, params, cookies) => {
  try {
    let headers = {
      "Content-Type": "application/json",

      appversion: packageJson.version,

      platform: "web",
    };

    if (
      cookies &&
      cookies[config.cookieName] &&
      cookies[config.cookieName].token &&
      cookies[config.cookieName].loginUserId
    ) {
      headers.Authorization = "Bearer " + cookies[config.cookieName].token;

      headers.loginUserId = cookies[config.cookieName].loginUserId;
    }

    if (
      cookies &&
      cookies[config.sessionCookie] &&
      cookies[config.sessionCookie].sessionId
    ) {
      headers.sessionId = cookies[config.sessionCookie].sessionId;
    }

    return await axios.post(url, params);
    // return await axios.post(url, params, { headers: headers });
  } catch ({ response }) {
    return response;
  }
};

export const invokeFormDataApi = async (url, formData, cookies) => {
  try {
    let headers = {
      "Content-Type": "multipart/form-data",
      appversion: packageJson.version,
      platform: "web",
    };
    if (
      cookies &&
      cookies[config.cookieName] &&
      cookies[config.cookieName].token &&
      cookies[config.cookieName].loginUserId
    ) {
      headers.Authorization = "Bearer " + cookies[config.cookieName].token;
      headers.loginUserId = cookies[config.cookieName].loginUserId;
    }
    if (
      cookies &&
      cookies[config.sessionCookie] &&
      cookies[config.sessionCookie].sessionId
    ) {
      headers.sessionId = cookies[config.sessionCookie].sessionId;
    }
    return await axios.post(url, formData, { headers: headers });
  } catch ({ response }) {
    return response;
  }
};

export const apiList = {
  // traffic tracking
  addWebTraffic: "/web/addWebTraffic",

  // user manager
  userLogin: "/login",
  signup: "/signup",
  userAdd: "/addUser",
  getUsers: "/getUsers",
  getUser: "/getUser",
  updateUser: "/updateUser",
  deleteUser: "/deleteUser",
  changePassword: "/changePassword",
  payAmount: "/payAmount",
  paymentCallback: "/payment/callback",
  // leads manager
  getLeads: "/getLeads",
  updateLeadStatus: "/updateLead",
  addLead: "/addLead",

  // blog manager
  addBlog: "/addBlog",
  getBlogs: "/getBlogs",
  getBlog: "/getBlog",
  updateBlog: "/updateBlog",
  deleteBlog: "/deleteBlog",
  approveBlog: "/approveBlog",
  getArticles: "/getArticles",
  getArticleByOgUrl: "/getArticleByOgUrl",

  // seo manager
  addSite: "/addSite",
  getAllSites: "/getAllSites",
  getsite: "/getSite",
  updateSite: "/updateSite",
  addMetaData: "/addMetaData",
  getMetaDataBySite: "/getMetaDataBySite",
  updateMetaData: "/updateMetaData",

  // web settings
  addLocation: "/addLocation",
  getLocations: "/getLocations",

  // add new page
  addNewPage: "/addNewPage",
  getPages: "/getPages",
  getPageByID: "/getPageByID",

  //get page details by ogUrl
  getPage: "/getPage",

  getLocationData: "/getLocationData",

  //update seo faqs
  updateSeoFaqs: "/updateSeoFaqs",

  getSeoFaqsBySiteId: "/getSeoFaqsBySiteId",

  //wallet 
  addFunds: "/addFunds",
  getFund: "/getFund",
  updateFunds: "/updateFunds",

  // ads manager 
  addTransaction: "/addTransaction",
  getTransaction: "/getTransaction",
  getTransactions: "/getTransactions",
  updateTransaction: "/updateTransaction",
  deleteTransaction: "/deleteTransaction",

  //leads 
  addDocument: "/addDocument",
  getDocument: "/getDocument",
  getDocuments: "/getDocuments",
  updateDocument: "/updateDocument",
  deleteDocument: "/deleteDocument",
};
