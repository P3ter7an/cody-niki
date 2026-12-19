# Cody & Niki

**Deux prototypes pour garder la main sur ses décisions.**  
[English overview](README.en.md) · [Télécharger la démo](https://github.com/P3ter7an/cody-niki/archive/refs/heads/main.zip) · [Participer](CONTRIBUTING.md)

Que dire à un commerçant quand on ne sait pas encore si une commande a échoué ? Quand une IA devrait-elle se taire pour laisser quelqu’un réfléchir ? Ces deux questions ont un point commun. Une personne doit pouvoir comprendre ce que l’outil sait, puis décider de la suite.

| Projet | À essayer | Ce qu’on vérifie |
| --- | --- | --- |
| [Cody](cody/) | Changer le niveau de preuve d’un incident fictif | Le commerçant et son prestataire reçoivent la même information avec des actions adaptées à leur rôle. |
| [Niki](niki/) | Demander de persévérer, puis arrêter la tâche et effacer la préférence | La tâche reste arrêtée jusqu’à une nouvelle session. |

### Essayer en une minute

1. Télécharger le ZIP ci-dessus et le décompresser en conservant les sous-dossiers.
2. Ouvrir **index.html** dans un navigateur. Aucun compte, serveur ou abonnement nécessaire.
3. Essayer les deux parcours du tableau. Les exemples sont en français et fonctionnent hors ligne.

Pour exécuter les quatre tests avec Node.js 20 ou plus récent, lancer `node --test test.js` à la racine du dossier. [Lire les tests](test.js).

### Cody · Rendre un rapport utile dès sa première lecture

Mon ambition est de proposer gratuitement aux petits commerçants locaux des rapports confidentiels qui les aident à prévenir des incidents numériques et à dialoguer avec leur prestataire. Mes moyens limités et mon manque d’expérience au départ ont ralenti le projet. Un premier travail de rédaction confidentiel m’a appris à séparer ce qui a été observé de ce qui reste à confirmer.

Dans la démo, une cliente ne voit aucune confirmation. Même si le problème d’affichage est reproduit en test, cela ne prouve pas qu’elle a payé deux fois. [Le code](cody/report.js) conserve cette nuance. Le lecteur choisit lui-même le niveau de preuve.

**Prochaine étape proposée** · Faire lire ce cas fictif à des commerçants volontaires et leur demander ce qu’ils vérifieraient avant de relancer la commande. Évaluer s’ils identifient la bonne personne à contacter et ce qui reste incertain.

### Niki · Aider au bon moment

Quand je tourne en rond, une question peut me débloquer. Quand je construis une idée, la même question peut me faire perdre le fil. J’aimerais qu’un assistant m’aide à mieux me comprendre et à prendre mes décisions sans devenir indispensable.

Dans la démo, le panneau permet de choisir le calme, de demander une question ou de persévérer. [La règle d’arrêt](niki/assistant.js) prime sur les préférences précédentes. Effacer une préférence ne donne jamais l’autorisation de reprendre.

**Prochaine étape proposée** · Comparer sur des tâches personnelles similaires le silence, une question et une suggestion. Noter si l’intervention était bienvenue, si j’ai pu commencer et si j’ai su recommencer seul. Publier les limites observées sans diffuser mes conversations.

### Ce que représente ce dépôt

Je suis Maël, développeur autodidacte en France. J’ouvre ici deux démonstrations indépendantes réalisées avec l’aide de ChatGPT. Le code est déterministe. Aucun modèle d’IA ne tourne dans ces démos. Cody ne se connecte à aucun commerce et Niki n’observe aucune activité personnelle.

Je ne revendique à ce stade ni déploiement chez des commerçants, ni attaque évitée, ni bénéfice démontré sur le bien-être. Les projets privés et les rapports réels restent confidentiels. La [licence MIT](LICENSE) couvre uniquement les fichiers publiés ici.
