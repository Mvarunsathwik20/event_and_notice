Backend (Django REST)

Setup:

1. Create a virtual environment and activate it:

   python -m venv venv
   # Windows
   venv\\Scripts\\activate
   # Unix
   source venv/bin/activate

2. Install dependencies:

   pip install -r requirements.txt

3. Run migrations and start server:

   python manage.py migrate
   python manage.py createsuperuser  # optional
   python manage.py runserver

API endpoints:
 - /api/notices/
 - /api/events/

Media uploaded to `media/` when DEBUG=True.


