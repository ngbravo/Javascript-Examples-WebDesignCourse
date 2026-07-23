//Conversion Controller
app.controller('ConversionCtrl', function($scope, $localStorage, $sessionStorage){
  this.categories = getCategories($localStorage);

  //this.categories = unitCategories;
  this.selectedCategory = this.categories[0];
  this.currentUnit = null;
  this.currentUnitValue = 0;
  this.convertedUnitValues = "N/A";
  this._lastSelectedCategory = null;
  this.favoriteUnitsCache = [];

  this.updateConvertedUnitValue = function(){
    try {
      if (this.selectedCategory !== this._lastSelectedCategory) {
        this.favoriteUnitsCache = [];
        if (this.selectedCategory && this.selectedCategory.units) {
          for (var i = 0; i < this.selectedCategory.units.length; i++) {
            if (this.selectedCategory.units[i].favorite === true) {
              this.favoriteUnitsCache.push(this.selectedCategory.units[i]);
            }
          }
        }
        this._lastSelectedCategory = this.selectedCategory;
      }

      if(this.currentUnit === null){
        this.convertedUnitValues = "N/A";
        return;
      }
      var toBase = this.currentUnitValue * this.currentUnit.conversionSlope + this.currentUnit.conversionOffset;
      var results = [];
      for(var i = 0; i < this.favoriteUnitsCache.length; i++){
        var unit = this.favoriteUnitsCache[i];
        var convertedValue = (toBase - unit.conversionOffset) / unit.conversionSlope;
        results.push({name: unit.name, value: convertedValue});
      }
      this.convertedUnitValues = results;
    }
    catch(err) {
        this.convertedUnitValue = "N/A";
    }
  };
});
