class productPage extends LoginPage{

constructor(page)
{
    super(page);
    this.page=page;
    this.baseURL=process.env.BASE_URL;
    this.productTitle=this.page.locator('.inventory_item_name');
    this.productPrice=this.page.locator('.inventory_item_price');
    this.addToCartButton=this.page.getByRole('button',{name:'Add to cart'});
    this.cartIcon=this.page.getByRole('link',{name:'1'});
    this.cartItemTitle=this.page.locator('.inventory_item_name');
    this.cartItemPrice=this.page.locator('.inventory_item_price');
}



























}