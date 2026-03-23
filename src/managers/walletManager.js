const { Wallet, providers, utils } = require('ethers');
const { Keypair, Connection, SystemProgram, Transaction, PublicKey } = require('@solana/web3.js');
const bitcoin = require('bitcoinjs-lib');
const bip39 = require('bip39');
const { Wallet } = require('@ethereumjs/wallet');
const logger = require('../utils/logger');
const config = require('../../config');

class WalletManager {
  constructor() {
    this.wallets = {}; // Хранит активные кошельки по блокчейну и адресу
  }

  async createWallet(blockchain, mnemonic = null) {
    let wallet;
    let newMnemonic = mnemonic;

    if (!newMnemonic) {
      newMnemonic = bip39.generateMnemonic(); // Генерация новой мнемоники, если не передана
    }

    switch (blockchain) {
      case 'ethereum':
        wallet = Wallet.fromMnemonic(newMnemonic);
        this.wallets.ethereum = this.wallets.ethereum || {};
        this.wallets.ethereum[wallet.address] = wallet;
        logger.info(`Ethereum кошелек создан: ${wallet.address}`);
        break;
      case 'solana':
        const seed = bip39.mnemonicToSeedSync(newMnemonic);
        const keypair = Keypair.fromSeed(seed.slice(0, 32));
        wallet = keypair;
        this.wallets.solana = this.wallets.solana || {};
        this.wallets.solana[keypair.publicKey.toBase58()] = keypair;
        logger.info(`Solana кошелек создан: ${keypair.publicKey.toBase58()}`);
        break;
      case 'bitcoin':
        const seedBuffer = bip39.mnemonicToSeedSync(newMnemonic);
        const node = bitcoin.bip32.fromSeed(seedBuffer, config.bitcoinNetwork);
        const child = node.derivePath("m/49'/0'/0'/0/0"); // Пример пути для P2WPKH
        wallet = bitcoin.payments.p2wpkh({ pubkey: child.publicKey, network: config.bitcoinNetwork });
        this.wallets.bitcoin = this.wallets.bitcoin || {};
        this.wallets.bitcoin[wallet.address] = wallet;
        logger.info(`Bitcoin кошелек создан: ${wallet.address}`);
        break;
      default:
        throw new Error('Неподдерживаемый блокчейн');
    }
    return { wallet, mnemonic: newMnemonic };
  }

  getWallet(blockchain, address) {
    return this.wallets[blockchain] ? this.wallets[blockchain][address] : null;
  }

  async getBalance(blockchain, address) {
    const connectionManager = require('./connectionManager');
    const connection = connectionManager.getConnection(blockchain);

    switch (blockchain) {
      case 'ethereum':
        const provider = connection;
        const balanceWei = await provider.getBalance(address);
        return utils.formatEther(balanceWei); // Перевод из wei в ETH
      case 'solana':
        const solanaConnection = connection;
        const publicKey = new PublicKey(address);
        const balanceLamports = await solanaConnection.getBalance(publicKey);
        return balanceLamports / 10 ** 9; // Перевод lamports в SOL
      case 'bitcoin':
        // Получение баланса Bitcoin сложнее, обычно требуется API обозревателя блоков
        logger.warn('Получение баланса Bitcoin пока не реализовано полностью.');
        return 0; // Заглушка
      default:
        throw new Error('Неподдерживаемый блокчейн');
    }
  }

  async sendTransaction(blockchain, fromAddress, toAddress, amount, privateKeyOrKeypair) {
    const connectionManager = require('./connectionManager');
    const connection = connectionManager.getConnection(blockchain);

    switch (blockchain) {
      case 'ethereum':
        const provider = connection;
        const wallet = new Wallet(privateKeyOrKeypair, provider);
        const tx = await wallet.sendTransaction({
          to: toAddress,
          value: utils.parseEther(amount.toString()),
        });
        await tx.wait();
        logger.info(`Ethereum транзакция отправлена: ${tx.hash}`);
        return tx.hash;
      case 'solana':
        const solanaConnection = connection;
        const fromKeypair = privateKeyOrKeypair;
        const toPublicKey = new PublicKey(toAddress);
        const transaction = new Transaction().add(
          SystemProgram.transfer({
            fromPubkey: fromKeypair.publicKey,
            toPubkey: toPublicKey,
            lamports: amount * 10 ** 9, // Перевод SOL в lamports
          })
        );
        const signature = await solanaConnection.sendTransaction(transaction, [fromKeypair]);
        await solanaConnection.confirmTransaction(signature);
        logger.info(`Solana транзакция отправлена: ${signature}`);
        return signature;
      case 'bitcoin':
        logger.warn('Отправка транзакции Bitcoin пока не реализована.');
        return null;
      default:
        throw new Error('Неподдерживаемый блокчейн');
    }
  }
}

module.exports = new WalletManager();