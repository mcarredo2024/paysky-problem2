# Simple Marketplace Application

## Overview

Build a simplified online marketplace application where users can:

- Register and manage their accounts
- List items for sale
- Browse and purchase available items

This assessment is focused on backend design and API development.  
Candidates are expected to implement the core functionality, including proper data handling, validation, and RESTful API design.

## Functional Requirements

1. User Management
    - Users can register an account with basic information.
    - Users can delete their account.

2. Product Management
    - Users can list items for sale.
    - Users can remove their own listings.
    - Users can browse all available items.

3. Shopping Cart
    - Users can add items to their cart.
    - Users can remove items from their cart.

4. Purchasing
    - Users can purchase items in their cart.
    - Upon purchase, the system should update item availability and clear the purchased items from the cart.

## Additional Notes

- Implement proper validation for required fields and data types.
- Return appropriate status codes (e.g., 201 for creation, 400 for invalid input, 404 for not found).
- Focus on modular code organization (routes, controllers, models, utils).
- Storage can be in-memory for simplicity, no database required.
