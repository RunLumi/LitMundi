import {publicWorks,publishedEditions,passagesFor,languageNames,reviewCategory,editionTitle} from './corpus';

/** Editions without their text. Each names the per-work file that holds its
 * passages, relative to the edition list so it also works on the mirror. */
export const searchEditions=()=>publicWorks().flatMap(work=>publishedEditions(work.id).map(edition=>({
  workId:work.id,editionId:edition.id,title:editionTitle(work,edition),originalTitle:work.title,titleLanguage:edition.title?edition.language:work.original_language,author:work.author,language:edition.language,languageName:languageNames[edition.language]??edition.language,reviewCategory:reviewCategory(edition),passagesPath:'search/'+work.id+'.json'
})));

/** Passages of every public edition of one work, keyed by edition. */
export const searchPassages=(workId:string)=>Object.fromEntries(publishedEditions(workId).map(edition=>[edition.id,passagesFor(edition)]));

export const json=(value:unknown)=>new Response(JSON.stringify(value),{headers:{'Content-Type':'application/json; charset=utf-8'}});
