import {getStore} from '@netlify/blobs';
import {makeHandler} from '../handler.mjs';
export default (req,context)=>makeHandler(getStore({name:'netzmission-kurs1',consistency:'strong'}))(req,context);
