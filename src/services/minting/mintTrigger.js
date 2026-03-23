// src/services/minting/mintTrigger.js
class MintTrigger {
  constructor() {
    // Инициализация триггера минтинга
  }

  // Логика для триггеров по действиям целевой аудитории
  onAudienceAction(action) {
    console.log(`Triggered by audience action: ${action}`);
  }

  // Логика для триггеров по ссылке
  onLinkTrigger(link) {
    console.log(`Triggered by link: ${link}`);
  }
}

module.exports = new MintTrigger();