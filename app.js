/**
 * console log wrapper
* @param {any} obj - the thing to log
 */
const l = obj => console.log(obj);

/**
 * calculate a discount from the price property value
 * @param {number} discountPercentage - the percentage of discount to apply to the price
 *
 */ 
let product = {
    name: 'Keyboard',
    price: 109.99,
    discountPrice: function(discountPercentage){
        let discountedPrice = this.price - this.price * discountPercentage;
        let formatter = new Intl.NumberFormat('en-CA', {
            style: "currency",
            currency: 'CAD'
        });

        return formatter.format(discountedPrice);
    }

}

product.name = 'Logitech Keyboard';
product.price = 99.99;

l(product.discountPrice(.15));

//add properties at whim 
product.description = 'The Logitech MX Keys Keyboard';

l(product);

product.formatPrice = function() {
    let formatter = new Intl.NumberFormat('en-CA', {
        style: "currency",
        currency: 'CAD'
    });

    return formatter.format(this.price);
}

l(product.formatPrice());

l(product['name']);

product['inventory']= 10; // estoy anadiendo una propiedad al objeto

l(product);


