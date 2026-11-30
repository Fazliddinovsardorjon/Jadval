(function hideBalanceCompletely() {
  function removeBalanceBlock() {
    document.querySelectorAll("div, section").forEach(el => {
      const txt = (el.textContent || "").toLowerCase();
      // Faqat "Balans" va "Joriy holati" bor kartochkani topib yashiradi
      if (
        txt.includes("balans") &&
        (txt.includes("joriy holati") || txt.includes("to‘ldirish") || txt.includes("to'ldirish")) &&
        !txt.includes("bildirishnomalar") &&
        !txt.includes("mavzu")
      ) {
        el.style.display = "none";
      }
    });
  }

  removeBalanceBlock();
  setInterval(removeBalanceBlock, 400);
})();
