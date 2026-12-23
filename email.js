/* Builds the email link in the browser so the address is not in the HTML. */
(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    var a = document.getElementById("email");
    if (a) a.href = "mailto:" + ["fardeenbablu6", "gmail.com"].join("@");
  });
})();
