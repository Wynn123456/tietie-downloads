(() => {
  const config = window.TIETIE_SALES_CONFIG || {};
  const toast = document.getElementById("toast");
  document.querySelectorAll("[data-buy]").forEach((link) => {
    if (config.buyUrl) {
      link.href = config.buyUrl;
      link.target = "_blank";
      link.rel = "noopener";
      document.getElementById("purchaseNote").textContent = "通过第三方平台安全支付";
    } else {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        toast.textContent = "请先在 config.js 中填写第三方购买链接";
        toast.classList.add("show");
        window.setTimeout(() => toast.classList.remove("show"), 2400);
      });
    }
  });
})();
