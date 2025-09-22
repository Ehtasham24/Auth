/**
 *
 * @swagger
 /**
 * @swagger
 * /RefreshToken:
 *   get:
 *     summary: Generate new access token using refresh token
 *     description: Returns a new access token if a valid refresh token is provided (in cookies or headers).
 *     tags: [Auth]
 *     parameters:
 *       - in: header
 *         name: refreshtoken
 *         schema:
 *           type: string
 *         required: false
 *         description: Refresh token sent via request header
 *     responses:
 *       200:
 *         description: New access token generated
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 accessToken:
 *                   type: string
 *                   example: eyJhbGciOiJIUzI1NiIsInR5cCI6...
 *       401:
 *         description: No refresh token provided
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: Access denied
 *       403:
 *         description: Invalid refresh token
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: Invalid token
 *       500:
 *         description: Internal server error
 *

 * @swagger
 * /Register:
 *   post:
 *     summary: Register a new user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: User registered successfully
 */

/**
 * @swagger
 * /login:
 *   post:
 *     summary: Login user
 *     description: Authenticate user with email and password, if successfull return and set a token in the cookie
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login successful
 */

/**
 * @swagger
 * /Products:
 *   get:
 *     summary: Get all products
 *     description: Fetches paginated products with sorting.
 *     tags:
 *       - Products
 *     parameters:
 *       - in: query
 *         name: Limit
 *         required: true
 *         schema:
 *           type: integer
 *         description: Number of products per page
 *       - in: query
 *         name: Page
 *         required: true
 *         schema:
 *           type: integer
 *         description: Page number
 *       - in: query
 *         name: Sort
 *         required: true
 *         schema:
 *           type: string
 *           enum: [ASC, DESC]
 *         description: Sorting order
 *       - in: query
 *         name: Column
 *         required: true
 *         schema:
 *           type: string
 *         description: Column name to sort by
 *     responses:
 *       200:
 *         description: List of products
 *       400:
 *         description: Invalid query params
 *       500:
 *         description: Internal server error
 */

/**
 * @swagger
 * /Categories:
 *   get:
 *     summary: Get all categories
 *     description: Fetches list of categories with id and name.
 *     tags:
 *       - Categories
 *     responses:
 *       200:
 *         description: List of categories
 *       500:
 *         description: Internal server error
 */
