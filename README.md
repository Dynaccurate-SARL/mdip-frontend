# MDIP App

The Medications Data Interoperability Project (MDIP) is funded project conducted by Dynaccurate and Pillcheck to create a large scale database of linked medications sourced from the EU, Canada, UK and USA which will flag medications associated with potential pharmacogenomic impacts.

## Environment Variables

Below are the required and optional environment variables for running the project. These should be set in a `.env` file at the project root.

### Core Environment Variables

| Variable                              | Required | Description                                                                 |
|---------------------------------------|----------|-----------------------------------------------------------------------------|
| `NEXT_PUBLIC_BASE_URL`                | Yes      | Base URL for the backend API. Example: `https://api.example.com`            |
| `NEXT_PUBLIC_EMAIL_JS_SERVICE_ID`     | No       | EmailJS service ID for sending emails via the Contact Us form.              |
| `NEXT_PUBLIC_EMAIL_JS_TEMPLATE_ID`    | No       | EmailJS template ID for formatting Contact Us emails.                       |
| `NEXT_PUBLIC_EMAIL_JS_PUBLIC_KEY`     | No       | EmailJS public key for authentication when sending Contact Us emails.       |


## How to Run the Project

1. **Install dependencies:**
	```bash
	npm install
	```

2. **Configure environment variables:**
	- Create a `.env.local` file in the root directory.
	- Add all required and any optional environment variables as needed.

3. **Run the development server:**
	```bash
	npm run dev
	```
	The app will be available at [http://localhost:3000](http://localhost:3000).

4. **Build for production:**
	```bash
	npm run build
	npm start
	```
