# SauceDemo end-to-end test plan

Start at [SauceDemo](https://www.saucedemo.com/). The five operations cover the shopper journey from signing in through placing a demo order and signing out. The reference behavior was checked in headless Chrome on December 13, 2026.

Use a fresh Playwright browser context for each scenario. For scenarios that require an authenticated shopper, sign in with the public demo account `standard_user` and password `secret_sauce`. Start with an empty cart except where the scenario adds its own items. Each step states what to verify. A mismatch is a test failure.

## 1. Sign in

### 1A. Sign in with a valid account

1. Open the site. Verify that **Username**, **Password**, and **Login** are visible.
2. Enter the standard credentials and select **Login**. Verify that `/inventory.html` opens, **Products** is visible, and the cart is empty.

### 1B. Reject missing credentials, an incorrect password, and a locked account

Run each row in a fresh browser context.

1. Open the site, enter the row’s credentials, and select **Login**.
2. Verify that the login form remains visible, the inventory is not displayed, and the indicated error appears.

| Username | Password | Expected error text after “Epic sadface” |
| --- | --- | --- |
| Blank | Blank | Username is required |
| `standard_user` | `wrong_password` | Username and password do not match any user in this service |
| `locked_out_user` | `secret_sauce` | Sorry, this user has been locked out. |

## 2. Browse and sort products

### 2A. Change inventory sort order

1. Sign in and verify that **Sort products** defaults to **Name (A to Z)**.
2. Select each option below. Check the full list against the stated order, with the first and last products as quick visual checks. Verify that all six products remain present once per sort.

| Sort option | Order to verify | First | Last |
| --- | --- | --- | --- |
| Name (A to Z) | Names ascending | Sauce Labs Backpack | Test.allTheThings() T-Shirt (Red) |
| Name (Z to A) | Names descending | Test.allTheThings() T-Shirt (Red) | Sauce Labs Backpack |
| Price (low to high) | Numeric prices in nondecreasing order | Sauce Labs Onesie | Sauce Labs Fleece Jacket |
| Price (high to low) | Numeric prices in nonincreasing order | Sauce Labs Fleece Jacket | Sauce Labs Onesie |

### 2B. Open a product and return to inventory

1. Sign in and note the name, description, and price for **Sauce Labs Backpack** on the inventory page.
2. Select the product name. Verify that the detail page shows the same name, description, and price, along with the product image and **Add to cart**.
3. Select **Back to products**. Verify that the **Products** view and sort control are visible again.

## 3. Add and remove cart items

### 3A. Add from both product views and remove items from the cart

1. Sign in and open **Sauce Labs Backpack**. Select **Add to cart**. Verify that its button changes to **Remove** and the cart badge shows **1**.
2. Select **Back to products**, then **Add to cart** on the **Sauce Labs Bike Light** card. Verify that the cart badge shows **2**.
3. Open the cart. Verify that **Your Cart** lists Backpack and Bike Light once each, with quantity **1** on each row and prices matching the catalog.
4. Select **Remove** on the Bike Light row. Verify that Backpack remains and the badge shows **1**.
5. Remove Backpack. Verify that the cart contains no product rows and the badge disappears.
6. Select **Continue Shopping**. Verify that the inventory opens and both product cards show **Add to cart**.

### 3B. Preserve the cart when the inventory reloads

1. Sign in and add **Sauce Labs Backpack** from the inventory page.
2. Reload the page. Verify that the Backpack card still shows **Remove** and the cart badge still shows **1**.
3. Open the cart and verify that the Backpack appears once with quantity **1**.

## 4. Check out and place an order

### 4A. Review and complete a one-item order

1. Sign in, add **Sauce Labs Backpack**, open the cart, and select **Checkout**. Verify that **Checkout: Your Information** opens.
2. Enter **Alex** for **First Name**, **Rivera** for **Last Name**, and **12345** for **Zip/Postal Code**. Select **Continue**.
3. Verify that **Checkout: Overview** lists one Backpack at **$29.99**, shows payment and shipping information, and displays **Item total $29.99**, **Tax $2.40**, and **Total $32.39**. Check that the item total plus tax equals the total.
4. Select **Finish**. Verify that **Checkout: Complete!** and **Thank you for your order!** appear.
5. Select **Back Home**. Verify that the inventory opens with an empty cart. Open the cart and verify there are no product rows.

### 4B. Require all three checkout fields

1. Sign in, add Backpack, open the cart, and select **Checkout**.
2. Leave all fields blank and select **Continue**. Verify that the form stays open and displays **Error: First Name is required**.
3. Enter **Alex** and select **Continue**. Verify **Error: Last Name is required**.
4. Enter **Rivera** and select **Continue**. Verify **Error: Postal Code is required**. Check that the first and last names are still filled in.
5. Enter **12345** and select **Continue**. Verify that the overview opens with the Backpack still in the order.

### 4C. Cancel checkout and retain the cart

Run each path from a fresh browser context. Sign in, add Backpack, open the cart, and select **Checkout**.

1. On **Checkout: Your Information**, select **Cancel**. Verify that **Your Cart** opens with Backpack at quantity **1**.
2. In a separate run, fill in Alex, Rivera, and 12345 and select **Continue**. On **Checkout: Overview**, select **Cancel**. Verify that **Products** opens with a cart badge of **1**. Open the cart and verify that the Backpack remains at quantity **1**.

## 5. Sign out

### 5A. End the shopping session

1. Sign in, open the navigation menu, and select **Logout**. Verify that the login form is visible.
2. In the same browser context, navigate directly to `/inventory.html`. Verify that the login form is displayed with an error explaining that inventory requires login, and that product controls are unavailable.
