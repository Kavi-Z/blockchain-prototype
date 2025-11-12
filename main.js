const SHA256 = require('crypto-js/sha256');

class transaction{
   constructor (fromAddress, toAddress, amount){
    this.fromAddress = fromAddress;
    this.toAddress = toAddress;
    this.amount = amount;
    }

}
class Block{
    constructor(  timestamp, transaction, prevhash=''){
     
        this.timestamp = timestamp;
        this.transaction = transaction;
        this.prevhash = prevhash;
        this.hash = this.calculateHash();
        this.nonce = 0;
        
    }
 
    calculateHash(){
        return SHA256(this.index + this.prevhash + this.timestamp + JSON.stringify(this.data)+ this.nonce).toString();
    }

    mineblock(difficulty){

        while(this.hash.substring(0, difficulty) !== Array(difficulty+1).join("0")){
            this.nonce++;
            this.hash = this.calculateHash();
        }
        console.log("Block mined: " + this.hash);

    }
}

class blockchain{
    constructor(){
        this.chain = [this.createGenesisBlock()];
        this.difficulty = 2;
        this.pendingTransactions = [];
        this.miningReward = 100;
    }

    createGenesisBlock(){
        return new Block("01/01/2020", "Genesis Block", "0");
    }

    getLatestBlock(){
        return this.chain[this.chain.length - 1];
    }

   minependingTransactions(miningRewardAddress){
        let block = new Block(Date.now(), this.pendingTransactions);
        block.prevhash = this.getLatestBlock().hash;
        block.mineblock(this.difficulty);

        console.log('Block successfully mined!');
        this.chain.push(block);

        this.pendingTransactions = [
            new transaction(null, miningRewardAddress, this.miningReward)
        ];
    }
    
    createTransaction(transaction){
        this.pendingTransactions.push(transaction);

    }

    getBalanceOfAddress(address){
        let balance = 0;

        for(const block of this.chain){
            for(const trans of block.transaction){
                if(trans.fromAddress === address){
                    balance -= trans.amount;
                }

                if(trans.toAddress === address){
                    balance += trans.amount;
                }
            }
        }

        return balance;

                }
    isChainValid(){

        if(this.chain.length === 1){
            return true;
        }

        for(let i=1; i<this.chain.length; i++){
            const currentBlock = this.chain[i];
            const prevBlock = this.chain[i-1];

            if(currentBlock.hash !== currentBlock.calculateHash()){
                return false;
            }

            if(currentBlock.prevhash !== prevBlock.hash){
                return false;
            }

        }
     
        return true;
    }
}

 let myCoin = new blockchain();
    // myCoin.addBlock(new Block(1, "10/07/2020", {amount: 4}));
    // myCoin.addBlock(new Block(2, "12/07/2020", {amount: 10}));

    // console.log('Is blockchain valid? ' + myCoin.isChainValid());

    // console.log(JSON.stringify(myCoin, null, 4));
  
    // myCoin.chain[1].data = {amount: 100};
    // myCoin.chain[1].hash = myCoin.chain[1].calculateHash();

    // console.log('Is blockchain valid? ' + myCoin.isChainValid());


    //after 2

    // console.log('Mining block 1...');
    // myCoin.addBlock(new Block(1, "10/07/2020", { amount: 4 }));

    // console.log('Mining block 2...');
    // myCoin.addBlock(new Block(2, "12/07/2020", { amount: 10 }));

    // console.log(JSON.stringify(myCoin, null, 4));
    // console.log('Is blockchain valid? ' + myCoin.isChainValid());
 
    myCoin.createTransaction(new transaction('address1', 'address2', 100));
    myCoin.createTransaction(new transaction('address2', 'address1', 50));

    console.log('\n Starting the miner...');
    myCoin.minependingTransactions('xaviers-address');

    console.log('\nBalance of xavier is', myCoin.getBalanceOfAddress('xaviers-address'));

    console.log('\n Starting the miner again...');
    myCoin.minependingTransactions('xaviers-address');

    console.log('\nBalance of xavier is', myCoin.getBalanceOfAddress('xaviers-address')); 
    
    console.log('\n Starting the miner again...');
    myCoin.minependingTransactions('xaviers-address');

    console.log('\nBalance of xavier is', myCoin.getBalanceOfAddress('xaviers-address'));