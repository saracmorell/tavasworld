/* Amazon Attribution: visitors from the paid TikTok ad get tracked Amazon links.
   Everyone else keeps the normal Amazon links (fallback). Added 2026-12-06. */
(function () {
  var TAGS = {
    tiktok_paid: {
      B0HV16HGQ8: "https://www.amazon.com/dp/B0HV16HGQ8?maas=maas_adg_41E65DE50DC58C1CC60F9ECBD1D4709D_afap_abs&ref_=aa_maas&tag=maas", // WIRE IT!
      B0HV1DK7V3: "https://www.amazon.com/dp/B0HV1DK7V3?maas=maas_adg_16BF0507E12839BEA4F3AA9F6116F410_afap_abs&ref_=aa_maas&tag=maas", // PIPE IT!
      B0HTF672LQ: "https://www.amazon.com/dp/B0HTF672LQ?maas=maas_adg_1F816434BB44FF6898C58B5418C4A165_afap_abs&ref_=aa_maas&tag=maas", // BUILD IT!
      B0HT93XSRW: "https://www.amazon.com/dp/B0HT93XSRW?maas=maas_adg_FBE8E427E74032B1F7D8408AE4672BC1_afap_abs&ref_=aa_maas&tag=maas", // FIX IT!
      B0HT956955: "https://www.amazon.com/dp/B0HT956955?maas=maas_adg_D5C8EF727D4873B727EE2B18685FBA97_afap_abs&ref_=aa_maas&tag=maas"  // COOL IT!
    }
  };
  var src = null;
  try {
    var p = new URLSearchParams(location.search);
    if (p.get("utm_source") === "tiktok" && p.get("utm_medium") === "paid") src = "tiktok_paid";
    try {
      if (src) sessionStorage.setItem("tw_src", src);
      else src = sessionStorage.getItem("tw_src");
    } catch (e) {}
  } catch (e) {}
  var map = src && TAGS[src];
  if (!map) return;
  var links = document.querySelectorAll('a[href*="amazon.com/dp/"]');
  for (var i = 0; i < links.length; i++) {
    var m = links[i].href.match(/\/dp\/([A-Z0-9]{10})(?:[/?#]|$)/);
    if (m && map[m[1]]) links[i].href = map[m[1]];
  }
})();
