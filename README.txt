=============================
RetailGuard AI – Setup Guide
=============================

PROJECT OVERVIEW

RetailGuard AI is a hackathon demo project that simulates an intelligent retail billing station monitoring system.

It detects:

1. Authorized Drawer Access
   (Drawer opened after POS event)

2. Unauthorized Drawer Access
   (Drawer opened without recent POS command)

The system includes:

-> Minimal Flask backend

-> Logical anomaly detection engine

-> Real-time dashboard frontend

-> Alert system

-> Simulated POS and drawer events

-------------------------------------------------------------------------------

SYSTEM REQUIREMENTS

1. Python 3.10 or newer

2. Web browser (Chrome recommended)

-------------------------------------------------------------------------------

STEP 1 – CREATE VIRTUAL ENVIRONMENT

1. Open terminal inside the project root folder: (ctrl+shift+~)

2. Create virtual environment:
    python -m venv venv

3. ACTIVATE VIRTUAL ENVIRONMENT:
    venv\Scripts\activate
    You should now see:
    (venv) before your terminal path.

-------------------------------------------------------------------------------

STEP 2 – INSTALL REQUIRED MODULES

pip install flask
pip install flask-cors

NOTE: one by one

-------------------------------------------------------------------------------

STEP 3 – RUN BACKEND SERVER
1. ctrl+shift+~
2. cd backend
3. python app.py
4. Running on http://127.0.0.1:5000 (result)

-------------------------------------------------------------------------------

STEP 4 – RUN FRONTEND SERVER
1. cd retailguard-ai/frontend
2. python -m http.server 5500
3. Serving HTTP on 0.0.0.0 port 5500 (result)

-------------------------------------------------------------------------------

STEP 5 – OPEN APPLICATION
Open browser and go to:
http://127.0.0.1:5500

Click “Go to Dashboard”.

-------------------------------------------------------------------------------

HOW TO DEMO

1. Authorized Case:

Click "Simulate POS Event"

Immediately click "Simulate Drawer Open"

Result:

Drawer opens

No alert triggered

Status turns green

2. Unauthorized Case:

Wait 5 seconds

Click "Simulate Drawer Open" only

Result:

🚨 Unauthorized alert triggered

Drawer turns red

Auto closes after 2 seconds

-------------------------------------------------------------------------------

HOW ANOMALY DETECTION WORKS

POS event stores timestamp in backend.

Drawer open request checks:

Was there a recent POS event?

Within allowed time window?

If yes → Authorized.

If no → Anomaly detected.

-------------------------------------------------------------------------------

NOTES

This is a demo simulation system.

Video stream is placeholder only.

AI-based motion recognition can be integrated into the same backend logic in future.

Designed for hackathon MVP demonstration.