import {languageNames,publicWorks,publishedEditions} from '../lib/corpus';
import {localeNames} from '../lib/i18n';
import {pagePath} from '../lib/urls';

export const prerender=true;

/** Built from the same catalog as the pages, so it names published editions only. */
export function GET({site}:{site:URL}){
  const url=(...parts:string[])=>new URL(pagePath(...parts),site).href;
  const works=publicWorks().sort((a,b)=>a.author.localeCompare(b.author,'en')||a.id.localeCompare(b.id,'en'));
  const editions=works.flatMap(work=>publishedEditions(work.id));
  const translations=editions.filter(edition=>edition.kind==='translation').length;
  const line=(work:(typeof works)[number])=>{
    const languages=[...new Set(publishedEditions(work.id).map(edition=>languageNames[edition.language]??edition.language))];
    return `- [${work.title} by ${work.author}](${url('en','works',work.id)}): ${work.first_published_year}, originally ${languageNames[work.original_language]??work.original_language}; read in ${languages.join(', ')}`;
  };
  const text=[
    '# LitMundi','',
    `> An open literary library of complete public-domain works, with translations shown beside traceable originals. ${works.length} works, ${editions.length} published editions, ${translations} of them translations.`,'',
    'Translations are AI-assisted. Their quality scores are AI assessments, not human certification. Each edition page states its source, rights basis and review record.','',
    '## Start here','',
    ...Object.entries(localeNames).map(([code,name])=>`- [The collection (${name})](${url(code)})`),
    `- [Authors](${url('en','authors')})`,
    `- [How quality is assessed](${url('en','quality')})`,
    `- [About](${url('en','about')})`,'',
    '## Works','',
    ...works.map(line),'',
  ].join('\n');
  return new Response(text,{headers:{'Content-Type':'text/plain; charset=utf-8'}});
}
