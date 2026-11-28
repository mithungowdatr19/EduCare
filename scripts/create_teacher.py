from getpass import getpass
from models.teacher import create_teacher

print("\n=== EduCare Teacher Account Setup ===")

name = input("Teacher name: ").strip()
username = input("Teacher username: ").strip()

if not name or not username:
    print("ERROR: Name and username are required.")
    raise SystemExit(1)

password = getpass("Create password: ")
confirm = getpass("Confirm password: ")

if len(password) < 10:
    print("ERROR: Password must contain at least 10 characters.")
    raise SystemExit(1)

if password != confirm:
    print("ERROR: Passwords do not match.")
    raise SystemExit(1)

if create_teacher(name, username, password):
    print("\nSUCCESS: Teacher account created.")
else:
    print("\nERROR: This username already exists.")
