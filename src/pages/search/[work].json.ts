import {publicWorks} from '../../lib/corpus';
import {json,searchPassages} from '../../lib/search-records';
export const prerender=true;
export const getStaticPaths=()=>publicWorks().map(work=>({params:{work:work.id}}));
export const GET=({params}:{params:{work:string}})=>json(searchPassages(params.work));
