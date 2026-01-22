import routes from 'express'
import {USERDATABYEMAIL} from './controller/controller.mjs';
const route=routes.Router();
route.get('/',USERDATABYEMAIL);