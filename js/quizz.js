function corriger(form) {
    var score = 0;

    if (form.q1[0].checked) { score++; }
    if (form.q2[1].checked) { score++; }
    if (form.q3[2].checked) { score++; }
    if (form.q4[1].checked) { score++; }
    if (form.q5[0].checked) { score++; }
    if (form.q6[2].checked) { score++; }
    if (form.q7[1].checked) { score++; }
    if (form.q8[0].checked) { score++; }
    if (form.q9[2].checked) { score++; }
    if (form.q10[1].checked) { score++; }
    if (form.q11[0].checked) { score++; }
    if (form.q12[1].checked) { score++; }
    if (form.q13[2].checked) { score++; }
    if (form.q14[0].checked) { score++; }
    if (form.q15[1].checked) { score++; }

    alert("Votre note est : " + score + " / 15");

    var correction = "Votre note finale : " + score + " / 15\n\n";
    correction += "Liste des réponses correctes :\n";
    correction += "1. 3x² + 2\n";
    correction += "2. 1 / x\n";
    correction += "3. -2 sin(2x)\n";
    correction += "4. x³\n";
    correction += "5. (1/2) e^(2x)\n";
    correction += "6. -cos(x)\n";
    correction += "7. 5\n";
    correction += "8. Le nombre de colonnes de A est égal au nombre de lignes de B\n";
    correction += "9. 7\n";
    correction += "10. det(A) ≠ 0\n";
    correction += "11. 1 / p\n";
    correction += "12. 1 / (p - a)\n";
    correction += "13. 1 / p²\n";
    correction += "14. Les coefficients b_n (termes en sinus)\n";
    correction += "15. Passer du domaine temporel au domaine fréquentiel";

    document.getElementById("resultat").value = correction;
}