import {EventEmitter} from 'events';
import _ from 'lodash';

export default _.extend({}, EventEmitter.prototype, {

  items: JSON.parse(localStorage.getItem('decks')) || [],

  getItems: function(){
    return this.items;
  },

  getItem: function(deckId){
    var deck;
    this.items.forEach(function(item){

      if(item.id == deckId){
        deck = item;
        return;
      }
    });
    return deck;
  },

  getNextId: function(){
    var id = -1;
    if(this.items && this.items.length > 0){
      for (var i = 0, len = this.items.length; i < len; i++) {
        if (this.items[i].id > id) {
          id = this.items[i].id;
        }
      }
    }

    return id + 1;
  },

  // Add item
  addItem: function(new_item){
    this.items.push(new_item);
    localStorage.setItem('decks', JSON.stringify(this.items));
  },

  // Remove item
  removeItem: function(item_id){

    //TODO recursive removal

    let items = this.items;

    _.remove(items,(item) => {
      return item_id == item.id;
    });

    this.items = items;
    localStorage.setItem('decks', JSON.stringify(this.items));
  },

  // Emit Change event
  emitChange: function(){
    this.emit('change');
  },

  // Add change listener
  addChangeListener: function(callback){
    this.on('change', callback);
  },

  // Remove change listener
  removeChangeListener: function(callback){
    this.removeListener('change', callback);
  }

});
