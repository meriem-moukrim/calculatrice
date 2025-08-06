 // Fonction de calcule selon l'opérateur
    function calculer(operateur) {
      var number1 = parseFloat(document.getElementById("number1").value);
      var number2 = parseFloat(document.getElementById("number2").value);
      var resultat;

      if (isNaN(number1) || isNaN(number2)) {
        alert("Svp, entrez un nombre valide.");
        return;
      }
      

      switch (operateur) {
        case '+':
          resultat = number1 + number2;
          break;
        case '-':
          resultat = number1 - number2;
          break;
        case '*':
          resultat = number1 * number2;
          break;
        case '/':
          if (number2 === 0) {
            alert("Impossible de diviser sur 0.");
            return;
          }
          resultat = number1 / number2;
          break;
        case '%':
          resultat = number1 % number2;
          break;
        case '**':
          resultat = number1 ** number2;
          break;
      }

      document.getElementById("resultat").value = resultat;
    }

    // Fonction pour vider les champs
    function supprimer() {
      const number1 = document.getElementById("number1");
      const number2 = document.getElementById("number2");
      const resultat = document.getElementById("resultat");

      if (number1.value.trim() !== "" || number2.value.trim() !== "" || resultat.value.trim() !== "") {
        number1.value = "";
        number2.value = "";
        resultat.value = "";
      } else {
        alert("Les champs sont déjà vides.");
      }
    }