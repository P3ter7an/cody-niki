// Fictional example. The person reviewing the report chooses the evidence level.
function report(confirmed = false) {
  const status = confirmed ? "Reproduit en test" : "À confirmer";
  const issue = confirmed
    ? "Sur deux commandes fictives, le panier a été validé sans afficher de confirmation."
    : "Une cliente dit ne pas avoir vu de confirmation après sa commande.";
  return {
    owner: [status, issue, "Un nouvel essai pourrait créer un doublon. Aucun double débit établi.",
      "Avant de relancer la commande, vérifier son statut avec le prestataire de la boutique."],
    provider: [status, issue, "Comparer le statut de la commande et la confirmation affichée dans un environnement de test autorisé.",
      "Après correction, vérifier sur une commande fictive que le reçu apparaît et qu’une seule commande existe."]
  };
}
if (typeof module !== "undefined") module.exports = report;
