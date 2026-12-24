import { LightningElement } from 'lwc';
import { loadStyle } from 'lightning/platformResourceLoader'
import fontawesome from '@salesforce/resourceUrl/fontawesome'
export default class MemoryGameLwc extends LightningElement { 
    
    Islibloaded = false;
    opencards = [];
    moves = 0;
    matchCards = [];
    totaltimer ='00:00';
    timerRef;
    showCongratulations = false;
    cards =[
       {id:1, listclass: "card" , type:'Smile', icon:'fa fa-smile-o'},
       {id:2, listclass: "card" , type:'Suitcase', icon:'fa fa-suitcase'},
       {id:3, listclass: "card" , type:'Docker', icon:'fa fa-cube'},
       {id:4, listclass: "card" , type:'Mug', icon:'fa fa-coffee'},
       {id:5, listclass: "card" , type:'Plane', icon:'fa fa-plane'},
       {id:6, listclass: "card" , type:'bicycle', icon:'fa fa-bicycle'},
       {id:7, listclass: "card" , type:'tree', icon:'fa fa-tree'},
       {id:8, listclass: "card" , type:'fire', icon:'fa fa-fire'},
       {id:9, listclass: "card" , type:'Smile', icon:'fa fa-smile-o'},
       {id:10, listclass: "card" , type:'Suitcase', icon:'fa fa-suitcase'},
       {id:11, listclass: "card" , type:'Docker', icon:'fa fa-cube'},
       {id:12, listclass: "card" , type:'Mug', icon:'fa fa-coffee'},
       {id:13, listclass: "card" , type:'Plane', icon:'fa fa-plane'},
       {id:14, listclass: "card" , type:'bicycle', icon:'fa fa-bicycle'},
       {id:15, listclass: "card" , type:'tree', icon:'fa fa-tree'},
       {id:16, listclass: "card" , type:'fire', icon:'fa fa-fire'},
       
    ]    

  
    displayCard(event) {
    const card = event.currentTarget;
    if (card.classList.contains('disabled')) return;

    card.classList.add('open', 'show', 'disabled');
    this.opencards = [...this.opencards, card];

    if (this.opencards.length === 2) {
        this.moves++;
        if(this.moves ===1)
        {
            this.timer();
        }
        if (this.opencards[0].dataset.type === this.opencards[1].dataset.type) {
            this.matchCards = this.matchCards .concat(this.opencards[0], this.opencards[1]);
            this.matched();
        } else {
            this.unmatched();
        }
    }
}


timer()
{
    let startdatetime =new Date();
    this.timerRef = setInterval(()=>{
    let diff = new Date().getTime() - startdatetime.getTime();
    let d = Math.floor(diff/1000);
    const m = Math.floor(d % 3600 /60);
    const s = Math.floor(d % 60);
    const mdisplay = m>0 ? m+(m===1 ? "minute, ":" minutes, "):"" 
    const sdisplay = s>0 ? s+(s===1 ? "second":" seconds"):"" 
    this.totaltimer = mdisplay + sdisplay;
    },1000)
}

  matched()
  {
    this.opencards[0].classList.add("match" , "disabled");
    this.opencards[1].classList.add("match" , "disabled");
    this.opencards[0].classList.remove("show" , "open");
    this.opencards[1].classList.remove("show" , "open");
    this.opencards = [];
    if(this.matchCards.length === 16)
    {
      window.clearInterval(this.timerRef);
      this.showCongratulations = true;
    }
  }

  shuffle()
  {
    this.showCongratulations = false;
    this.opencards = [];
    this.moves = 0;
    this.matchCards = [];
    this.totaltimer ='00:00';
    window.clearInterval(this.timerRef);
    let elem= this.template.querySelectorAll('.card');
    Array.from(elem).forEach(item=>{
        item.classList.remove("show","open","match","disabled")
    })

    /* shuffle and swap  logic*/
    let array = [...this.cards];
    let counter = array.length;
    while(counter>0)
    {
        let index = Math.floor(Math.random()*counter);
        counter--;
        let temp= array[counter];
        array[counter] = array[index]
        array[index] = temp
    }
    this.cards = [...array];
  }

  unmatched()
  {
    this.opencards[0].classList.add("unmatch");
    this.opencards[1].classList.add("unmatch");
    this.action('Disable');
    setTimeout(()=>{
     this.opencards[0].classList.remove("show" , "open", "unmatch");
     this.opencards[1].classList.remove("show" , "open", "unmatch");
     this.opencards =[];
     this.action('Enable');
    },1100)
  }

  
action(state) {
    this.template.querySelectorAll('.card').forEach(card => {
        if (state === 'Disable') {
            card.classList.add('disabled');
        } else if (state === 'Enable' && !card.classList.contains('match')) {
            card.classList.remove('disabled');
        }
    });
}

    renderedCallback(){
    if(this.Islibloaded)
    {
        return 
    
    }
    else{
          loadStyle(this,fontawesome+'/fontawesome/css/font-awesome.min.css').then(()=>{
            console.log("loaded successfully")
           }).catch(error=>{
           console.log(error)
           })
           this.Islibloaded = true;
    }
    
}   
    
}