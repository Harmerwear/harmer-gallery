/* HARMER Gallery · store edition (29 Nov 2026)
   Runs inside the frame that the Salla store opens on its home page.
   Pieces that exist in the store (the black "Harrat" hoodie, pant and tee) open the real product page;
   the bag opens the real cart. Everything else stays inside the Gallery. */
(function(){
  var framed = window.top !== window.self;
  var AR = document.documentElement.lang === "ar";
  var STORE = "https://harmerwear.com/" + (AR ? "ar" : "en") + "/";
  var REAL = {
    hoodie: "harmer-essential-hoodie/p1161104184",
    pant:   "harmer-essential-pant/p1345298220",
    tee:    "harmer-essential-heavy-tee/p1443401561"
  };
  function go(u){ try{ window.top.location.href = u; }catch(e){ window.open(u, "_top"); } }
  function target(a){
    var h = a.getAttribute("href") || "";
    var m = h.match(/^product(?:-ar)?\.html\?(.*)$/);
    if (m){
      var q = new URLSearchParams(m[1]);
      if ((q.get("c") || "harrat") === "harrat" && REAL[q.get("g")]) return STORE + REAL[q.get("g")];
      return null;
    }
    if (/^bag(?:-ar)?\.html/.test(h)) return STORE + "cart";
    return null;
  }
  function notInStore(a){
    var m = (a.getAttribute("href") || "").match(/^product(?:-ar)?\.html\?(.*)$/);
    return !!m && (new URLSearchParams(m[1]).get("c") || "harrat") !== "harrat";
  }
  if (framed){
    /* inside the store: no prototype notices; colours that are not in the store yet cannot be opened */
    var st = document.createElement("style");
    st.textContent = ".proto,#wnote{display:none!important}";
    document.head.appendChild(st);
    document.addEventListener("click", function(e){
      var a = e.target.closest && e.target.closest("a[href]");
      if (!a) return;
      var u = target(a);
      if (u){ e.preventDefault(); e.stopPropagation(); go(u); return; }
      if (notInStore(a)){ e.preventDefault(); e.stopPropagation(); }
    }, true);
    /* the waitlist button opens the store's own sign-up (the early list lives there) */
    document.addEventListener("submit", function(e){
      if (e.target && e.target.id === "wform"){ e.preventDefault(); e.stopPropagation(); go(STORE + "account/profile"); }
    }, true);
    /* tell the store page which Gallery page is showing, so a reload comes back to it */
    try{ window.parent.postMessage({harmerGallery: location.pathname.split("/").pop() + location.search}, "*"); }catch(e){}
  }
})();
