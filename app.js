document.getElementById('year').textContent = new Date().getFullYear();
function showPlayer(){const p=document.getElementById('player');if(!p)return;p.hidden=false;p.scrollIntoView({behavior:'smooth',block:'center'});}
function hidePlayer(){const p=document.getElementById('player');if(p)p.hidden=true;}
const seriesData={
 uzak:{number:'01',title:'المدينة البعيدة',meta:'دراما • عائلي • تشويق',description:'حكاية عائلية مليئة بالأسرار والصراعات والقرارات المصيرية، تتشابك فيها العلاقات بين أفراد العائلة وسط أحداث متصاعدة.',about:'تعرّف إلى عالم المدينة البعيدة، شخصياتها، تطورات قصتها وآخر أخبار حلقاتها. تُحدّث هذه الصفحة بالمعلومات والروابط الموثوقة عند توفرها.',tone:'one'},
 yeraltı:{number:'02',title:'تحت الأرض',meta:'دراما • تشويق • جريمة',description:'عمل درامي مشحون بالتوتر والصراعات، حيث تتقاطع المصالح والأسرار وتواجه الشخصيات اختبارات صعبة.',about:'تابع دليل مسلسل تحت الأرض وأبرز مستجداته وتحليلات إعلاناته وحلقاته.',tone:'two'},
 tasacak:{number:'03',title:'هذا البحر سوف يفيض',meta:'دراما • اجتماعي',description:'حكاية اجتماعية تتداخل فيها الروابط العائلية والمواجهات والمشاعر القوية في أجواء درامية.',about:'هذه الصفحة تجمع المعلومات الأساسية وآخر الأخبار المتعلقة بالمسلسل.',tone:'three'},
 anne:{number:'04',title:'نصف الأم',meta:'دراما • عائلي',description:'قصة إنسانية تتمحور حول العائلة والعلاقات والاختيارات التي تغيّر حياة الشخصيات.',about:'تابع هنا أخبار المسلسل وتحديثات الحلقات والمعلومات المتاحة من المصادر الموثوقة.',tone:'four'}
};
const item=seriesData[new URLSearchParams(location.search).get('id')];
if(item&&document.getElementById('detail-title')){document.title=item.title+' | TURC DRAMA';
  const seoDescription=item.description+' تابع الأخبار والتحديثات على TURC DRAMA.';
  document.querySelector('meta[name="description"]')?.setAttribute('content',seoDescription);
  document.querySelector('meta[property="og:title"]')?.setAttribute('content',document.title);
  document.querySelector('meta[property="og:description"]')?.setAttribute('content',seoDescription);
  const schema=document.createElement('script');
  schema.type='application/ld+json';
  schema.textContent=JSON.stringify({"@context":"https://schema.org","@type":"TVSeries",name:item.title,description:item.description,inLanguage:"ar",url:location.href,publisher:{"@type":"Organization",name:"TURC DRAMA"}});
  document.head.appendChild(schema);document.getElementById('detail-title').textContent=item.title;document.getElementById('detail-number').textContent=item.number;document.getElementById('detail-meta').textContent=item.meta;document.getElementById('detail-description').textContent=item.description;document.getElementById('detail-about').textContent=item.about;document.getElementById('detail-poster').classList.add('poster-'+item.tone);}
else if(document.getElementById('detail-title')){document.getElementById('detail-title').textContent='المسلسل غير موجود';document.getElementById('detail-description').textContent='اختر أحد المسلسلات من الصفحة الرئيسية.';document.getElementById('detail-about').textContent='يمكنك العودة إلى قائمة المسلسلات لاختيار صفحة أخرى.';}