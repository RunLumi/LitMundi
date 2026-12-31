import {json,searchEditions} from '../lib/search-records';
export const prerender=true;
export const GET=()=>json(searchEditions());
