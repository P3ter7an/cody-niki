# Cody & Niki

[Français](README.md) · [Download both demos](https://github.com/P3ter7an/cody-niki/archive/refs/heads/main.zip) · [Tests](test.js)

I’m Maël, a self-taught developer in France. I built these standalone examples with help from ChatGPT to explore two decisions that should stay in human hands.

### Cody · How certain is the report?

I want to offer small local businesses free, confidential reports they can use with a service provider. Limited resources and my early lack of experience slowed the project. Preparing a confidential report taught me to mark uncertainty explicitly.

In this fictional checkout case, a customer never sees a confirmation. Reproducing a missing confirmation does not establish a duplicate payment. [Cody](cody/report.js) keeps the evidence level consistent in the owner’s summary and the provider’s checklist. A human selects that level. I’d like to ask volunteer shopkeepers what they would check next and whom they would contact.

### Niki · When should an assistant stay quiet?

A question can help when I am stuck or interrupt a thought I want to finish. I want to understand which kind of help leaves me better able to decide for myself.

Choose **Persévérer**, then **Arrêter la tâche** and **Oublier ma préférence**. [Niki](niki/assistant.js) stays stopped. Only **Nouvelle session** restarts it. My next experiment would compare silence, a question and a suggestion on similar tasks, recording whether I welcomed the intervention and could repeat the task independently.

### Reproduce the examples

Extract the ZIP and open **index.html** with both subfolders intact. The interface is in French. In Cody, switch **Signalement seul** (reported) to **Reproduit en test** (reproduced in testing). Compare the two status labels. For automated checks, run `node --test test.js` with Node.js 20+.

These are offline, rule-based prototypes with fictional inputs. They require no AI service, credentials or installation. There is no claim of production adoption, prevented attacks or demonstrated wellbeing benefits. Private projects and real reports remain confidential.

[Contributing](CONTRIBUTING.md) · [MIT license for this repository](LICENSE)
