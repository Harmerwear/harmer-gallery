/* HARMER · Option 5 · The Gallery · inner pages (shop, product, story, help, bag) in English and Arabic.
   Each page file is a small shell: <html lang dir><body data-page="...">. Everything else is drawn here. */
(function(){
  var AR=document.documentElement.lang==="ar", page=document.body.dataset.page, SUF=AR?"-ar":"";
  function href(p,q){return p+SUF+".html"+(q||"")}
  var L=AR?{
    shop:"المتجر",story:"قصتنا",help:"المساعدة",bag:"السلة",wait:"انضم لقائمة الانتظار",other:"English",sar:"ر.س",view:"عرض القطعة",
    drop:"دروب 01 · الفصل الأول",size:"المقاس",colour:"اللون",vat:"شامل ضريبة القيمة المضافة",add:"أضف إلى السلة",
    protoBag:"نموذج تجريبي: السلة للمعاينة فقط. لا يتم أي طلب.",added:"أُضيفت إلى سلة المعاينة.",viewBag:"عرض السلة",
    turn:"اضغط على القطعة لتدويرها",complete:"أكمل <em>الإطلالة.</em>",
    delivery:"التوصيل",returns:"الاسترجاع",payment:"الدفع",
    dTxt:"جدة: التوصيل في اليوم التالي للطلبات المؤكدة قبل الساعة 2 ظهراً. باقي مدن المملكة خلال 2–4 أيام عمل. الشحن 25 ر.س، ومجاني للطلبات من 250 ر.س وأكثر. نشحن حالياً داخل المملكة العربية السعودية فقط.",
    rTxt:"خلال 7 أيام من تاريخ الاستلام، والقطعة غير ملبوسة وبتاقاتها الأصلية. القطع المعيبة: تواصل معنا خلال 3 أيام من الاستلام.",
    pTxt:"مدى، فيزا، ماستركارد، Apple Pay و STC Pay. لا يتوفر الدفع عند الاستلام.",
    ftStore:"المتجر",ftHelp:"المساعدة",gallery:"المعرض",shopDrop:"تسوّق دروب 01",delRet:"التوصيل والاسترجاع",contact:"تواصل معنا",
    tag:"بعد الجيم. بكل أناقة.",tag2:"AFTER GYM. STILL ELEGANT.",
    proto:"نموذج للمراجعة فقط. غير مرتبط بالمتجر: لا طلبات ولا حفظ ولا إرسال. صور المنتجات معاينات بالذكاء الاصطناعي، وأسماء القطع والألوان مقترحات."
  }:{
    shop:"Shop",story:"Story",help:"Help",bag:"Bag",wait:"Join the waitlist",other:"العربية",sar:"SAR",view:"View piece",
    drop:"Drop 01 · The First Chapter",size:"Size",colour:"Colour",vat:"VAT included",add:"Add to bag",
    protoBag:"Prototype: the bag is only a preview. Nothing is ordered.",added:"Added to the preview bag.",viewBag:"View bag",
    turn:"Click the piece to turn it round",complete:"Complete <em>the look.</em>",
    delivery:"Delivery",returns:"Returns",payment:"Payment",
    dTxt:"Next day in Jeddah for orders confirmed before 2 pm. Rest of Saudi Arabia 2–4 working days. Shipping 25 SAR, free from 250 SAR. Saudi Arabia only for now.",
    rTxt:"Within 7 days of delivery, unworn and with tags. Faulty items should be reported within 3 days.",
    pTxt:"mada, Visa, Mastercard, Apple Pay and STC Pay. No cash on delivery.",
    ftStore:"Store",ftHelp:"Help",gallery:"The gallery",shopDrop:"Shop Drop 01",delRet:"Delivery and returns",contact:"Contact",
    tag:"After gym. Still elegant.",tag2:"بعد الجيم. بكل أناقة.",
    proto:"Prototype for review. Not connected to the store: nothing is ordered, saved or sent. Product images are AI previews; line and colour names are proposals."
  };
  var COL={
    harrat:{en:"Harrat",ar:"حرّات",hex:"#141414",time:AR?"وقت <em>الظهيرة.</em>":"At <em>noon.</em>",say:AR?"ضوء واضح. درجة واحدة نظيفة.":"Sharp light. One clean tone.",tone:AR?"أسود":"Black"},
    tamr:{en:"Tamr",ar:"تمر",hex:"#87532e",time:AR?"ساعة <em>الغروب.</em>":"Golden <em>hour.</em>",say:AR?"دافئ وعميق وسهل التنسيق.":"Warm, deep and easy to wear.",tone:AR?"بنّي":"Brown"},
    luban:{en:"Luban",ar:"لبان",hex:"#c9bba2",time:AR?"في <em>الليل.</em>":"After <em>dark.</em>",say:AR?"فاتح وسط الليل.":"Light against the night.",tone:AR?"بيج فاتح":"Oat"}
  };
  var GAR={
    hoodie:{line:"Sukoon",ar:"سكون",kind:"Hoodie",kindAr:"هودي",price:289,asp:"955/1120",shots:["1-front","2-back","3-logo-detail","4-fabric","5-on-body"],
      mat:"Brushed cotton fleece. Double-layer hood, no drawcords.",matAr:"قطن فليس ناعم. قبعة بطبقتين، بدون أربطة.",
      spec:["Brushed cotton fleece","Double-layer hood, no drawcords","Hidden side-seam pockets","Small gold tab at the hem","Gold H logo on the chest"],
      specAr:["قطن فليس ناعم","قبعة بطبقتين، بدون أربطة","جيوب جانبية مخفية","علامة ذهبية صغيرة عند الحاشية","شعار H ذهبي على الصدر"],
      story:"Stillness. The heavy hoodie with a double-layer hood and no drawcords.",storyAr:"السكون. الهودي الثقيل بقبعة من طبقتين وبدون أربطة."},
    tee:{line:"Thabat",ar:"ثبات",kind:"Heavy Tee",kindAr:"تيشيرت",price:169,asp:"1059/1103",shots:["1-front","2-back","3-logo-detail","4-neck-detail","5-on-body"],
      mat:"100% combed cotton, pre-shrunk.",matAr:"قطن ممشّط 100%، معالج ضد الانكماش.",
      spec:["100% combed cotton","Pre-shrunk","Gold H logo on the chest"],specAr:["قطن ممشّط 100%","معالج ضد الانكماش","شعار H ذهبي على الصدر"],
      story:"Steadiness. The heavy combed-cotton tee that keeps its shape.",storyAr:"الثبات. التيشيرت القطني الثقيل الذي يحافظ على شكله."},
    pant:{line:"Waqar",ar:"وقار",kind:"Pant",kindAr:"بنطال",price:239,asp:"546/1120",shots:["1-front","2-back","3-logo-detail","4-waistband-detail","5-on-body"],
      mat:"Soft French terry. Straight leg, not a jogger.",matAr:"فرنش تيري ناعم. قصّة مستقيمة، ليس جوغر.",
      spec:["Soft French terry","Straight leg, not a jogger","Gold H logo on the left thigh"],specAr:["فرنش تيري ناعم","قصّة مستقيمة، ليس جوغر","شعار H ذهبي على الفخذ الأيسر"],
      story:"Dignity. The straight-leg French terry pant.",storyAr:"الوقار. البنطال المستقيم من الفرنش تيري."}
  };
  var ORDER=["harrat","tamr","luban"], TYPES=["hoodie","tee","pant"];
  function cname(c){return AR?COL[c].ar:COL[c].en}
  function gname(g){return AR?GAR[g].kindAr+" "+GAR[g].ar:GAR[g].line+" "+GAR[g].kind}
  function gnameHtml(g){var G=GAR[g];return AR?G.kindAr+" "+G.ar+'<span class="en" lang="en" dir="ltr">'+G.line+'</span>':G.line+" "+G.kind+'<span class="ar" lang="ar" dir="rtl">'+G.ar+'</span>'}
  function money(n){return n+" "+L.sar}
  function cut(c,g,back){return "cut/"+c+"-"+g+(back?"-2-back":"-1-front")+".webp"}
  function purl(c,g){return href("product","?g="+g+"&c="+c)}
  function el(html){var d=document.createElement("div");d.innerHTML=html;return d.firstElementChild}
  function bag(){try{return JSON.parse(localStorage.getItem("harmer-bag")||"[]")}catch(e){return[]}}
  function save(b){try{localStorage.setItem("harmer-bag",JSON.stringify(b))}catch(e){} count()}
  function count(){var n=bag().length,e=document.getElementById("bagN");if(e){e.textContent=n;e.style.display=n?"":"none"}}

  /* a piece hanging free, as on the home page */
  function work(c,g,i,h){
    var G=GAR[g], dy=["2vh","-2vh","0vh"][i%3];
    return '<a class="work" href="'+purl(c,g)+'" style="--h:'+h+';--asp:'+G.asp+';--dy:'+dy+';--fd:'+(-i*2.3)+'s" aria-label="'+gname(g)+", "+cname(c)+", "+money(G.price)+'">'+
      '<span class="piece"><span class="flip"><img class="ft" alt="" src="'+cut(c,g)+'"><img class="bk" alt="" loading="lazy" src="'+cut(c,g,1)+'"></span></span><span class="ground" aria-hidden="true"></span>'+
      '<span class="cap"><span class="n">0'+(i+1)+'</span><b>'+gnameHtml(g)+'</b><span class="m">'+(AR?G.matAr:G.mat)+'</span><i>'+money(G.price)+'<u>'+L.view+'</u></i></span></a>';
  }
  var HT={hoodie:"min(42vh,400px,62vw)",tee:"min(38vh,360px,58vw)",pant:"min(50vh,470px,100vw)"};

  /* ---------- top bar and footer ---------- */
  var main=document.createElement("main");
  var other=(page+(AR?"":"-ar")+".html")+location.search;
  var top=el('<header class="top"><a href="'+href("index")+'" aria-label="HARMER"><img src="assets/logo-charcoal-tight.png" alt="HARMER"></a><nav>'+
    [["shop",L.shop,""],["story",L.story,"opt"],["help",L.help,"opt"]].map(function(x){return '<a class="'+x[2]+'" href="'+href(x[0])+'"'+((page===x[0]||(page==="product"&&x[0]==="shop"))?' aria-current="page"':'')+'>'+x[1]+'</a>'}).join("")+
    '<a href="'+href("bag")+'"'+(page==="bag"?' aria-current="page"':'')+'>'+L.bag+'<span class="n" id="bagN"></span></a>'+
    '<a class="lang '+(AR?"en":"ar")+'" href="'+other+'" lang="'+(AR?"en":"ar")+'"'+(AR?' dir="ltr"':'')+'>'+L.other+'</a></nav></header>');
  var foot=el('<footer class="foot"><div class="wrap"><div><img src="assets/logo-gold-tight.png" alt="HARMER"><div>'+L.tag+'<br><span class="'+(AR?"en":"ar")+'" lang="'+(AR?"en":"ar")+'" dir="'+(AR?"ltr":"rtl")+'">'+L.tag2+'</span></div></div>'+
    '<div><h4>'+L.ftStore+'</h4><a href="'+href("index")+'">'+L.gallery+'</a><a href="'+href("shop")+'">'+L.shopDrop+'</a><a href="'+href("story")+'">'+L.story+'</a></div>'+
    '<div><h4>'+L.ftHelp+'</h4><a href="'+href("help")+'">'+L.delRet+'</a><a href="'+href("help","#contact")+'">'+L.contact+'</a></div>'+
    '<div class="proto">'+L.proto+'</div></div></footer>');
  document.body.append(top,main,foot); count();

  /* ---------- shop: three walls, one per colour ---------- */
  if(page==="shop"){
    document.title="HARMER · "+L.shop;
    main.innerHTML='<div class="wrap pagehead"><p class="eyebrow">'+L.drop+'</p><h1>'+(AR?'تسع قطع. <em>ثلاثة ألوان.</em>':'Nine pieces. <em>Three colours.</em>')+'</h1>'+
      '<div class="chips" style="margin-top:24px">'+ORDER.map(function(c){return '<a href="#'+c+'"><i class="dot" style="background:'+COL[c].hex+'"></i>'+cname(c)+'</a>'}).join("")+'</div></div>'+
      ORDER.map(function(c,k){return '<section class="wall w-'+c+'" id="'+c+'"><div class="sun" aria-hidden="true"></div><div class="word" aria-hidden="true">'+cname(c)+'</div><div class="wrap">'+
        '<div class="wallhead"><div><p class="eyebrow">'+(AR?"القاعة":"Room")+' 0'+(k+1)+' · '+cname(c)+' '+COL[c].tone+'</p><h2>'+COL[c].time+'</h2></div><p>'+COL[c].say+'</p></div>'+
        '<div class="row">'+TYPES.map(function(g,i){return work(c,g,i,HT[g])}).join("")+'</div></div></section>'}).join("");
  }

  /* ---------- product ---------- */
  if(page==="product"){
    var q=new URLSearchParams(location.search), g=GAR[q.get("g")]?q.get("g"):"hoodie", c=COL[q.get("c")]?q.get("c"):"harrat", size="M", G=GAR[g];
    main.innerHTML='<div class="pd"><div class="stage" id="stage"><div class="sun" aria-hidden="true"></div><div class="word" aria-hidden="true">'+(AR?G.ar:G.line)+'</div>'+
      '<span class="hint">'+L.turn+'</span><button class="hero" id="hero" type="button" aria-label="'+L.turn+'"><span class="piece" style="--asp:'+G.asp+'"><span class="flip"><img class="ft" id="hf" alt=""><img class="bk" id="hb" alt=""></span></span><span class="ground"></span></button>'+
      '<img class="photo" id="photo" alt=""><div class="th" id="th"></div></div>'+
      '<div class="buy"><p class="eyebrow">'+L.drop+'</p><h1>'+gnameHtml(g)+'</h1><p class="price">'+money(G.price)+'</p><p class="muted" style="margin:0;font-size:13px">'+L.vat+'</p>'+
      '<p class="lbl">'+L.colour+': <span id="pCol" style="color:var(--ink)"></span></p><div class="chips" id="cols"></div>'+
      '<p class="lbl">'+L.size+'</p><div class="sizes" id="sizes"></div>'+
      '<div class="acts"><button class="btn solid wide" id="add">'+L.add+'</button><a class="btn wide" href="'+href("index")+'">'+L.wait+'</a></div>'+
      '<p class="note" id="msg">'+L.protoBag+'</p>'+
      '<ul class="spec">'+(AR?G.specAr:G.spec).map(function(s){return "<li>"+s+"</li>"}).join("")+'</ul>'+
      '<details><summary>'+L.delivery+'</summary><p>'+L.dTxt+'</p></details><details><summary>'+L.returns+'</summary><p>'+L.rTxt+'</p></details><details><summary>'+L.payment+'</summary><p>'+L.pTxt+'</p></details></div></div>'+
      '<section class="wall" id="also"><div class="sun" aria-hidden="true"></div><div class="wrap"><div class="wallhead"><h2>'+L.complete+'</h2></div><div class="row" id="alsoRow"></div></div></section>';
    var stage=document.getElementById("stage"), th=document.getElementById("th"), hero=document.getElementById("hero"), photo=document.getElementById("photo");
    hero.onclick=function(){hero.classList.toggle("turned")};
    function paint(){
      document.title="HARMER · "+gname(g)+" · "+cname(c);
      stage.className="stage w-"+c; document.getElementById("also").className="wall w-"+c;
      document.getElementById("hf").src=cut(c,g); document.getElementById("hb").src=cut(c,g,1);
      document.getElementById("pCol").textContent=cname(c)+" "+COL[c].tone;
      th.innerHTML="";
      var first=el('<button type="button" aria-pressed="true"><img class="c" alt="" src="'+cut(c,g)+'"></button>');
      first.onclick=function(){stage.classList.remove("shot");press(first)}; th.appendChild(first);
      G.shots.slice(2).forEach(function(s){
        var src="img/"+c+"-"+g+"-"+s+".jpg", b=el('<button type="button" aria-pressed="false"><img alt="" loading="lazy" src="'+src+'"></button>');
        b.onclick=function(){photo.src=src;stage.classList.add("shot");press(b)}; th.appendChild(b);
      });
      stage.classList.remove("shot");
      [].forEach.call(document.getElementById("cols").children,function(k){k.setAttribute("aria-pressed",k.dataset.c===c)});
      document.getElementById("alsoRow").innerHTML=TYPES.filter(function(t){return t!==g}).map(function(t,i){return work(c,t,i,HT[t])}).join("");
    }
    function press(b){[].forEach.call(th.children,function(k){k.setAttribute("aria-pressed",k===b)})}
    ORDER.forEach(function(k){var b=el('<button type="button" data-c="'+k+'"><i class="dot" style="background:'+COL[k].hex+'"></i>'+cname(k)+'</button>');
      b.onclick=function(){c=k;history.replaceState(null,"","?g="+g+"&c="+c);paint()}; document.getElementById("cols").appendChild(b)});
    ["S","M","L","XL","XXL"].forEach(function(s){var b=el('<button type="button" aria-pressed="'+(s===size)+'">'+s+'</button>');
      b.onclick=function(){size=s;[].forEach.call(document.getElementById("sizes").children,function(k){k.setAttribute("aria-pressed",k===b)})}; document.getElementById("sizes").appendChild(b)});
    document.getElementById("add").onclick=function(){var b=bag();b.push({g:g,c:c,s:size});save(b);
      document.getElementById("msg").innerHTML=L.added+' <a href="'+href("bag")+'">'+L.viewBag+'</a>'};
    paint();
  }

  /* ---------- story ---------- */
  if(page==="story"){
    document.title="HARMER · "+L.story;
    var S=AR?{eye:"الفصل الأول",h1:'<span class="l1">بعد الجيم.</span> <em>بكل أناقة.</em>',lead:"رجل يستثمر في جسده وانضباطه في الجيم. احترامه لنفسه وأناقته ما تتوقف عند باب النادي.",
        eye2:"مختلف بهدوء · QUIETLY DIFFERENT",h2:"لساعات ما بعد <em>التمرين.</em>",p:"HARMER ملابس يومية فاخرة للرجل في السعودية: أثليجر راقٍ وأساسيات عصرية. أقمشة ثقيلة، خطوط نظيفة، وعلامة ذهبية صغيرة واحدة.",cta:"تسوّق دروب 01",
        eye3:"دروب 01",h3:"ثلاث <em>قطع.</em>",eye4:"حرّات · تمر · لبان",h4:"ثلاثة <em>ألوان.</em>"}
      :{eye:"The First Chapter",h1:'<span class="l1">After gym.</span> <em>Still elegant.</em>',lead:"A man invests in his body and his discipline at the gym. His self-respect and his style should not stop when he leaves.",
        eye2:"Quietly different · مختلف بهدوء",h2:"Made for the hours <em>after training.</em>",p:"HARMER is premium everyday wear for men in Saudi Arabia: refined athleisure and contemporary essentials. Heavy fabrics, clean lines, one small gold mark.",cta:"Shop Drop 01",
        eye3:"Drop 01",h3:"Three <em>pieces.</em>",eye4:"Harrat · Tamr · Luban",h4:"Three <em>colours.</em>"};
    var CC={hoodie:"harrat",tee:"tamr",pant:"luban"};
    main.innerHTML='<section class="dark hero"><div class="wrap"><p class="eyebrow">'+S.eye+'</p><h1>'+S.h1+'</h1><p class="lead">'+S.lead+'</p></div></section>'+
      '<section class="sec"><div class="wrap two"><div><p class="eyebrow">'+S.eye2+'</p><h2>'+S.h2+'</h2><p class="lead">'+S.p+'</p><p style="margin-top:28px"><a class="btn solid" href="'+href("shop")+'">'+S.cta+'</a></p></div>'+
      '<img src="img/harrat-hoodie-5-on-body.jpg" alt="'+gname("hoodie")+'"></div></section>'+
      '<section class="wall w-harrat"><div class="sun" aria-hidden="true"></div><div class="wrap"><div class="wallhead"><div><p class="eyebrow">'+S.eye3+'</p><h2>'+S.h3+'</h2></div></div>'+
      '<div class="row">'+TYPES.map(function(g,i){return work("harrat",g,i,HT[g]).replace('<span class="m">'+(AR?GAR[g].matAr:GAR[g].mat)+'</span>','<span class="m">'+(AR?GAR[g].storyAr:GAR[g].story)+'</span>')}).join("")+'</div></div></section>'+
      '<section class="dark sec" style="padding-bottom:0"><div class="wrap" style="padding-bottom:36px"><p class="eyebrow">'+S.eye4+'</p><h2>'+S.h4+'</h2></div>'+
      '<div class="strip">'+[["harrat","tee"],["tamr","hoodie"],["luban","pant"]].map(function(x){return '<figure><a href="'+href("shop","#"+x[0])+'"><img loading="lazy" src="img/'+x[0]+'-'+x[1]+'-5-on-body.jpg" alt="'+gname(x[1])+", "+cname(x[0])+'"></a><figcaption>'+cname(x[0])+'</figcaption></figure>'}).join("")+'</div></section>';
  }

  /* ---------- help ---------- */
  if(page==="help"){
    document.title="HARMER · "+L.help;
    var X=AR?[
      ["التوصيل","اليوم التالي",["جدة: اليوم التالي للطلبات المؤكدة قبل الساعة 2 ظهراً.","باقي مدن المملكة: خلال 2–4 أيام عمل.","نشحن حالياً داخل المملكة العربية السعودية فقط.","شركات الشحن: سمسا وأرامكس."],""],
      ["رسوم الشحن","25<small>ر.س</small>",["25 ر.س شاملة الضريبة.","مجاني للطلبات من 250 ر.س وأكثر."],""],
      ["الاسترجاع","7<small>أيام</small>",["خلال 7 أيام من تاريخ الاستلام.","القطعة غير ملبوسة وبتاقاتها الأصلية.","أول استبدال للمقاس أو اللون في كل طلب مجاني.","القطع المعيبة: تواصل معنا خلال 3 أيام من الاستلام."],""],
      ["الدفع","",["مدى، فيزا، ماستركارد.","Apple Pay و STC Pay.","لا يتوفر الدفع عند الاستلام."],""],
      ["المقاسات","S – XXL",["S، M، L، XL، XXL.","سيُضاف دليل المقاسات بعد اعتماد العينات."],""],
      ["تواصل معنا","",["واتساب: <span dir=\"ltr\">0591299969</span>","البريد: support@harmerwear.com","الرد من 9 صباحاً إلى 11 مساءً بتوقيت السعودية."],"contact"]]
    :[
      ["Delivery","Next day",["Jeddah: next day, for orders confirmed before 2 pm.","Rest of Saudi Arabia: 2–4 working days.","Saudi Arabia only for now.","Carriers: SMSA and Aramex."],""],
      ["Shipping cost","25<small>SAR</small>",["25 SAR, VAT included.","Free from 250 SAR."],""],
      ["Returns","7<small>days</small>",["Within 7 days of delivery.","Unworn, with tags.","The first size or colour exchange on an order is free.","Faulty items: report within 3 days."],""],
      ["Payment","",["mada, Visa, Mastercard.","Apple Pay and STC Pay.","No cash on delivery."],""],
      ["Sizes","S – XXL",["S, M, L, XL, XXL.","A size guide will be added once samples are approved."],""],
      ["Contact","",["WhatsApp: 0591299969","Email: support@harmerwear.com","Replies 9 am to 11 pm, Saudi time."],"contact"]];
    main.innerHTML='<div class="wrap"><div class="pagehead"><p class="eyebrow">'+L.help+'</p><h1>'+(AR?'التوصيل، الاسترجاع، <em>التواصل.</em>':'Delivery, returns, <em>contact.</em>')+'</h1></div><div class="help">'+
      X.map(function(s){return '<section'+(s[3]?' id="'+s[3]+'"':'')+'><h3>'+s[0]+'</h3>'+(s[1]?'<div class="big">'+s[1]+'</div>':'')+'<ul>'+s[2].map(function(t){return "<li>"+t+"</li>"}).join("")+'</ul></section>'}).join("")+'</div></div>';
  }

  /* ---------- bag ---------- */
  if(page==="bag"){
    var B=AR?{eye:"سلتك",sum:"الملخص",sub:"المجموع الفرعي",ship:"الشحن",tot:"الإجمالي",free:"مجاني",co:"الدفع يفتح عند الإطلاق",note:"الأسعار شاملة ضريبة القيمة المضافة. نموذج تجريبي: لا يتم أي طلب ولا يُحفظ شيء في المتجر.",
        empty:"سلتك فارغة، وهذه عيّنة لعرض شكل الصفحة.",rm:"إزالة"}
      :{eye:"Your bag",sum:"Summary",sub:"Subtotal",ship:"Shipping",tot:"Total",free:"Free",co:"Checkout opens at launch",note:"Prices include VAT. Prototype: nothing is ordered or saved to the store.",
        empty:"Your bag is empty, so this is a sample to show the page.",rm:"Remove"};
    main.innerHTML='<div class="wrap"><div class="pagehead"><p class="eyebrow">'+B.eye+'</p><h1 id="ttl"></h1></div><div class="bag"><div id="lines"></div>'+
      '<aside class="sum"><h3>'+B.sum+'</h3><dl><dt>'+B.sub+'</dt><dd id="sub"></dd><dt>'+B.ship+'</dt><dd id="ship"></dd><dt class="tot">'+B.tot+'</dt><dd class="tot" id="tot"></dd></dl>'+
      '<button class="btn solid wide" disabled>'+B.co+'</button><p class="note">'+B.note+'</p></aside></div></div>';
    (function draw(){
      var b=bag(), sample=false; if(!b.length){b=[{g:"hoodie",c:"harrat",s:"L"},{g:"pant",c:"harrat",s:"L"}];sample=true}
      var box=document.getElementById("lines"), sub=0; box.innerHTML=sample?'<p class="note" style="margin:0 0 6px">'+B.empty+'</p>':"";
      b.forEach(function(x,i){var G=GAR[x.g]; sub+=G.price;
        box.insertAdjacentHTML("beforeend",'<div class="line"><a class="im" href="'+purl(x.c,x.g)+'"><img alt="" src="'+cut(x.c,x.g)+'"></a><div><b>'+gname(x.g)+'</b><small>'+cname(x.c)+' · '+L.size+' '+x.s+'</small>'+(sample?'':'<button class="rm" data-i="'+i+'">'+B.rm+'</button>')+'</div><b>'+money(G.price)+'</b></div>')});
      var ship=sub>=250?0:25;
      document.title="HARMER · "+L.bag; document.getElementById("ttl").textContent=L.bag+" ("+b.length+")";
      document.getElementById("sub").textContent=money(sub); document.getElementById("ship").textContent=ship?money(ship):B.free; document.getElementById("tot").textContent=money(sub+ship);
      [].forEach.call(box.querySelectorAll(".rm"),function(k){k.onclick=function(){var q2=bag();q2.splice(+k.dataset.i,1);save(q2);draw()}});
    })();
  }
})();
