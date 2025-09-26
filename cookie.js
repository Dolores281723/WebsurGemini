window.addEventListener("load", function(){
    window.cookieconsent.initialise({
      "palette": {
        "popup": {
          "background": "#212529",
          "text": "#ffffff"
        },
        "button": {
          "background": "#FF8C00",
          "text": "#ffffff"
        }
      },
      "theme": "classic",
      "position": "bottom-right",
      "content": {
        "message": "Este sitio web utiliza cookies para garantizar que obtengas la mejor experiencia de navegación.",
        "dismiss": "¡Entendido!",
        "link": "Leer más",
        "href": "politica-cookies.html"
      }
    })
});