/* 会社情報・住所・電話番号の正本は data.js。住所は地図検索用の日本語表記を保持。 */
const strings={
 ja:{subtitle:"お問い合わせ・事業所案内",language:"言語",contact:"お問い合わせ",locations:"事業所一覧",phone:"電話番号",fax:"FAX",email:"メールアドレス",web:"公式サイト",call:"電話する",map:"Google マップで見る",mailAction:"メールを送る",siteAction:"公式サイトを見る",save:"連絡先を保存",office:["本社","本社工場","関東営業所"]},
 en:{subtitle:"Contact & office locations",language:"Language",contact:"Contact",locations:"Office locations",phone:"Telephone",fax:"Fax",email:"Email",web:"Website",call:"Call",map:"View in Google Maps",mailAction:"Send email",siteAction:"Visit website",save:"Save contact",office:["Head office","Head office factory","Kanto sales office"]},
 fr:{subtitle:"Contacts et établissements",language:"Langue",contact:"Nous contacter",locations:"Nos établissements",phone:"Téléphone",fax:"Fax",email:"E-mail",web:"Site officiel",call:"Appeler",map:"Ouvrir Google Maps",mailAction:"Envoyer un e-mail",siteAction:"Voir le site officiel",save:"Enregistrer le contact",office:["Siège social","Usine du siège","Bureau commercial du Kantō"]},
 ar:{subtitle:"التواصل ومواقع المكاتب",language:"اللغة",contact:"اتصل بنا",locations:"مواقع المكاتب",phone:"الهاتف",fax:"الفاكس",email:"البريد الإلكتروني",web:"الموقع الرسمي",call:"اتصال",map:"عرض في خرائط Google",mailAction:"إرسال بريد إلكتروني",siteAction:"زيارة الموقع الرسمي",save:"حفظ جهة الاتصال",office:["المقر الرئيسي","مصنع المقر الرئيسي","مكتب مبيعات كانتو"]},
 ko:{subtitle:"문의 및 사업장 안내",language:"언어",contact:"문의하기",locations:"사업장 안내",phone:"전화번호",fax:"팩스",email:"이메일",web:"공식 웹사이트",call:"전화하기",map:"Google 지도에서 보기",mailAction:"이메일 보내기",siteAction:"공식 사이트 보기",save:"연락처 저장",office:["본사","본사 공장","간토 영업소"]},
 zh:{subtitle:"联系方式及营业网点",language:"语言",contact:"联系我们",locations:"营业网点",phone:"电话",fax:"传真",email:"电子邮件",web:"官方网站",call:"拨打电话",map:"在 Google 地图中查看",mailAction:"发送邮件",siteAction:"访问官方网站",save:"保存联系人",office:["总部","总部工厂","关东营业所"]},
 th:{subtitle:"ข้อมูลติดต่อและที่ตั้งสำนักงาน",language:"ภาษา",contact:"ติดต่อเรา",locations:"ที่ตั้งสำนักงาน",phone:"โทรศัพท์",fax:"โทรสาร",email:"อีเมล",web:"เว็บไซต์ทางการ",call:"โทรศัพท์",map:"ดูใน Google Maps",mailAction:"ส่งอีเมล",siteAction:"ไปยังเว็บไซต์ทางการ",save:"บันทึกรายชื่อผู้ติดต่อ",office:["สำนักงานใหญ่","โรงงานสำนักงานใหญ่","สำนักงานขายคันโต"]},
 vi:{subtitle:"Liên hệ và địa chỉ cơ sở",language:"Ngôn ngữ",contact:"Liên hệ",locations:"Địa chỉ các cơ sở",phone:"Điện thoại",fax:"Fax",email:"Email",web:"Trang web chính thức",call:"Gọi điện",map:"Xem trên Google Maps",mailAction:"Gửi email",siteAction:"Truy cập trang web",save:"Lưu liên hệ",office:["Trụ sở chính","Nhà máy trụ sở chính","Văn phòng kinh doanh Kanto"]}
};
const data=window.COMPANY;
// 表示用の多言語住所。地図・vCard は data.js の正式な日本語住所を使用する。
const addressTranslations={
  "hq": {
    "source": "大阪府大東市諸福5-14-3",
    "en": "5-14-3 Morofuku, Daito, Osaka, {postal}, Japan",
    "fr": "5-14-3 Morofuku, Daitō, préfecture d’Osaka, {postal}, Japon",
    "ar": "5-14-3 موروفوكو، مدينة دايتو، محافظة أوساكا، {postal}، اليابان",
    "ko": "일본 오사카부 다이토시 모로후쿠 5-14-3, {postal}",
    "zh": "日本大阪府大东市诸福5-14-3，{postal}",
    "th": "5-14-3 โมโรฟุกุ เมืองไดโตะ จังหวัดโอซากะ {postal} ประเทศญี่ปุ่น",
    "vi": "5-14-3 Morofuku, TP. Daito, tỉnh Osaka, {postal}, Nhật Bản"
  },
  "factory": {
    "source": "大阪府大東市新田西町1-10",
    "en": "1-10 Shinden Nishimachi, Daito, Osaka, {postal}, Japan",
    "fr": "1-10 Shinden Nishimachi, Daitō, préfecture d’Osaka, {postal}, Japon",
    "ar": "1-10 شيندن نيشيماتشي، مدينة دايتو، محافظة أوساكا، {postal}، اليابان",
    "ko": "일본 오사카부 다이토시 신덴니시마치 1-10, {postal}",
    "zh": "日本大阪府大东市新田西町1-10，{postal}",
    "th": "1-10 ชินเด็นนิชิมาจิ เมืองไดโตะ จังหวัดโอซากะ {postal} ประเทศญี่ปุ่น",
    "vi": "1-10 Shinden Nishimachi, TP. Daito, tỉnh Osaka, {postal}, Nhật Bản"
  },
  "kanto": {
    "source": "埼玉県さいたま市南区文蔵3-4-3",
    "en": "3-4-3 Buzo, Minami-ku, Saitama City, Saitama, {postal}, Japan",
    "fr": "3-4-3 Buzō, arrondissement de Minami, ville de Saitama, préfecture de Saitama, {postal}, Japon",
    "ar": "3-4-3 بوزو، حي مينامي، مدينة سايتاما، محافظة سايتاما، {postal}، اليابان",
    "ko": "일본 사이타마현 사이타마시 미나미구 부조 3-4-3, {postal}",
    "zh": "日本埼玉县埼玉市南区文藏3-4-3，{postal}",
    "th": "3-4-3 บูโซ เขตมินามิ เมืองไซตามะ จังหวัดไซตามะ {postal} ประเทศญี่ปุ่น",
    "vi": "3-4-3 Buzo, quận Minami, TP. Saitama, tỉnh Saitama, {postal}, Nhật Bản"
  }
};
function localizedAddress(o,lang){
 const translations=addressTranslations[o.id];
 const translated=lang!=="ja"&&translations&&translations.source===o.addressJa&&translations[lang];
 if(!translated)return isolate(node("p","address","〒"+o.postal+"　"+o.addressJa),"ja");
 const p=node("p","address");p.lang=lang==="zh"?"zh-Hans":lang;p.dir=lang==="ar"?"rtl":"ltr";
 const text=translated.replace("{postal}",o.postal);
 // Keep number and postal-code groups in left-to-right order, including RTL text.
 text.split(/(\d+(?:-\d+)+)/g).forEach((part,i)=>{if(i%2)p.append(isolate(node("bdi","",part)));else p.append(document.createTextNode(part))});
 return p;
}

function node(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n}
function link(url,label,cls=""){const a=node("a",cls,label);a.href=url;if(url.startsWith("https://")){a.target="_blank";a.rel="noopener noreferrer"}return a}
function isolate(n,language){n.dir="ltr";n.classList.add("bidi");if(language)n.lang=language;return n}
const international=n=>String(n).startsWith("0")?"+81 "+n.slice(1):n;
const tel=n=>"tel:"+international(n).replace(/[^+0-9]/g,"");
const displayNumber=(n,lang)=>lang==="ja"?n:international(n);
const maps=o=>"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent("〒"+o.postal+" "+o.addressJa);
const esc=s=>String(s).replace(/\\/g,"\\\\").replace(/\r\n|\r|\n/g,"\\n").replace(/[,;]/g,c=>"\\"+c);
function saveContact(){
 const lines=["BEGIN:VCARD","VERSION:3.0","N:;"+esc(data.nameJa)+";;;","FN:"+esc(data.nameJa),"ORG:"+esc(data.nameJa)];
 data.offices.forEach((o,i)=>{lines.push("TEL;TYPE=WORK,VOICE"+(i===0?",PREF":"")+":"+tel(o.phone).slice(4));lines.push("TEL;TYPE=WORK,FAX:"+tel(o.fax).slice(4));lines.push("ADR;TYPE=WORK:;;"+esc(o.addressJa)+";;;"+o.postal+";Japan")});
 lines.push("EMAIL;TYPE=INTERNET,WORK:"+data.email,"URL:"+data.website,"END:VCARD");
 const url=URL.createObjectURL(new Blob([lines.join("\r\n")+"\r\n"],{type:"text/vcard;charset=utf-8"}));const a=link(url,"");a.download="shin-ei-contact.vcf";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),3000)
}
function detail(label,value){const d=node("div","detail");d.append(node("span","key",label),value);return d}
function render(lang){
 if(!Object.prototype.hasOwnProperty.call(strings,lang))lang="ja";
 const t=strings[lang],company=lang==="ja"?data.nameJa:data.nameEn;
 document.documentElement.lang=lang==="zh"?"zh-Hans":lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";document.getElementById("language").value=lang;
 document.getElementById("language-label").textContent=t.language;document.getElementById("subtitle").textContent=t.subtitle;document.getElementById("company-name").textContent=company;document.getElementById("logo").alt=company;document.getElementById("contact-heading").textContent=t.contact;document.getElementById("locations-heading").textContent=t.locations;document.getElementById("foot").textContent=company;const footer=document.getElementById("footer-site");footer.href=data.website;footer.textContent=t.siteAction;document.title=company+" | "+t.contact;document.getElementById("page-description").content=company+" | "+t.subtitle;
 const primary=data.offices[0],general=document.getElementById("general");general.replaceChildren();
 general.append(node("p","contact-label",t.phone),isolate(link(tel(primary.phone),displayNumber(primary.phone,lang),"contact-primary")));
 general.append(detail(t.email,isolate(link("mailto:"+data.email,data.email,"text-link"))),detail(t.web,isolate(link(data.website,data.website,"text-link"))));
 const action=node("div","buttons");action.append(link(tel(primary.phone),t.call,"btn primary"),link("mailto:"+data.email,t.mailAction,"btn"),link(data.website,t.siteAction,"btn"));const save=node("button","btn",t.save);save.type="button";save.addEventListener("click",saveContact);action.append(save);general.append(action);
 const offices=document.getElementById("offices");offices.replaceChildren();data.offices.forEach((o,i)=>{const c=node("section","card");c.append(node("h3","",t.office[({hq:0,factory:1,kanto:2})[o.id]]||(lang==="ja"?o.titleJa:lang==="fr"?o.titleFr:o.titleEn)||o.titleJa),localizedAddress(o,lang));const phones=node("div","phone-row"),phone=node("div"),fax=node("div");phone.append(node("small","",t.phone),isolate(link(tel(o.phone),displayNumber(o.phone,lang))));fax.append(node("small","",t.fax),isolate(node("span","",displayNumber(o.fax,lang))));phones.append(phone,fax);c.append(phones);const buttons=node("div","buttons");buttons.append(link(tel(o.phone),t.call,"btn primary"),link(maps(o),t.map,"btn"));c.append(buttons);offices.append(c)})
}
const preferred=(navigator.languages||[navigator.language||"ja"]).map(l=>l.toLowerCase().split("-")[0]);let stored;try{stored=localStorage.getItem("shinei-contact-language")}catch{};render(Object.prototype.hasOwnProperty.call(strings,stored)?stored:preferred.find(l=>Object.prototype.hasOwnProperty.call(strings,l))||"ja");document.getElementById("language").addEventListener("change",e=>{render(e.target.value);try{localStorage.setItem("shinei-contact-language",e.target.value)}catch{}});
