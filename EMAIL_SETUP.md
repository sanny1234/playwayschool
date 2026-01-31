# Appointment Form – Email Setup (tiwarisanny93@gmail.com)

Jab koi **Make Appointment** form submit karega, aapko **tiwarisanny93@gmail.com** par email aayegi.

## Step 1: EmailJS account

1. [https://www.emailjs.com/](https://www.emailjs.com/) par jao  
2. **Sign Up** karo (free)  
3. **Email Services** → **Add New Service**  
   - **Gmail** choose karo  
   - Apna Gmail connect karo (jis se email bhejni hai – optional, ya phir “Send to” sirf template me set karenge)

## Step 2: Email Service

1. **Email Services** → **Add New Service**  
2. Service name: `playwayschool` (ya kuch bhi)  
3. **Service ID** copy karo (e.g. `service_xxxxx`)  
4. **Connect Account** se Gmail connect karo (optional – agar aap hi “from” dikhana chahte ho)

## Step 3: Email Template

1. **Email Templates** → **Create New Template**  
2. **To Email** me likho: `tiwarisanny93@gmail.com`  
3. **Subject** (e.g.): `New Appointment – {{guardian_name}}`  
4. **Content** me ye variables use karo:

```
Guardian Name: {{guardian_name}}
Guardian Email: {{guardian_email}}
Child Name: {{child_name}}
Child Age: {{child_age}}
Message: {{message}}
```

5. **Template ID** copy karo (e.g. `template_xxxxx`)

## Step 4: Public Key

1. **Account** → **API Keys**  
2. **Public Key** copy karo

## Step 5: Project me add karo

1. Project root me `.env` file banao (agar nahi hai)  
2. Is tarah add karo (apne real values daalo):

```
VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
VITE_EMAILJS_SERVICE_ID=your_service_id_here
VITE_EMAILJS_TEMPLATE_ID=your_template_id_here
```

3. Dev server dubara start karo: `npm run dev`

Ab jab koi appointment form submit karega, **tiwarisanny93@gmail.com** par email aayegi.
