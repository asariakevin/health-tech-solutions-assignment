# Overview

This is simple task management system

## Tech Stack

For the Front End I have used Next.js, Material UI and React Query

For the Backend I have used Django Rest Framework and Sqlite

## Setup Instructions

### Backend

To run the backend ensure that you have Python 3.14.2 installed
and in your path.

1. Change to the backend directory

```bash
cd backend/
```

1. Create a python virtualenv and activate it

```bash
python -m venv venv
source venv/bin/activate

```

1. Install the dependencies

```bash
pip install -r requirements.txt
```

1. Change to the project directory

```bash
cd task_project/
```

1. Perform database migrations

```bash
python manage.py migrate
```

1. Run the development server

```bash
python manage.py runserver
```

The backend server will be running at <http://127.0.01:8000>
NOTE: We are using Sqlite db to store the data and thus no need to setup a separate database server

### Frontend

To run the frontend ensure that you have at least the minimun Node.js version of 20.9 installed and in your path.

Open a new terminal and change to the tasks-app directory in the frontend directory

```bash
cd frontend/tasks-app/
```

Then install the dependencies

```bash
npm install
```

Finally, run the development server

```bash
npm run dev
```

The frontend server will be running at <http://localhost:3000>,
open this URL in your browser to see the application in action.

Since there are no tasks in the database yet you need to add a new task to
the backend by clicking the Add Task button
