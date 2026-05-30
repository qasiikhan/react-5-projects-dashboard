import streamlit as st
import random
import datetime

# Page configuration
st.set_page_config(page_title="Group 4 - 5 Mini Projects Dashboard", page_icon="🚀", layout="centered")

# Sidebar for Navigation
st.sidebar.title("Navigation")
project = st.sidebar.selectbox("Choose a Project", ["Todo List", "Clock", "Quote Generator", "Calculator", "Weather Info"])

st.title(f"🚀 {project}")
st.markdown("---")

# 1. TODO LIST PROJECT
if project == "Todo List":
    st.subheader("📝 Smart Todo Manager")
    if 'todos' not in st.session_state:
        st.session_state.todos = []
    
    new_todo = st.text_input("Add a new task:", placeholder="e.g., Complete Web Engineering assignment")
    if st.button("Add Task") and new_todo:
        st.session_state.todos.append(new_todo)
        st.rerun()
        
    if st.session_state.todos:
        for i, task in enumerate(st.session_state.todos):
            col1, col2 = st.columns([0.8, 0.2])
            col1.write(f"👉 {task}")
            if col2.button("❌", key=f"del_{i}"):
                st.session_state.todos.pop(i)
                st.rerun()
    else:
        st.info("No tasks added yet!")

# 2. CLOCK PROJECT
elif project == "Clock":
    st.subheader("🕒 Digital Clock & Date")
    now = datetime.datetime.now()
    st.metric(label="Current Time (Local)", value=now.strftime("%H:%M:%S"))
    st.write(f"📅 **Date:** {now.strftime('%A, %d %B %Y')}")

# 3. QUOTE GENERATOR
elif project == "Quote Generator":
    st.subheader("💬 Motivational Quote Generator")
    quotes = [
        "The only way to do great work is to love what you do. - Steve Jobs",
        "Success is not final, failure is not fatal: it is the courage to continue that counts. - Winston Churchill",
        "Super coding skills come from continuous debugging! - Group 4",
        "Code is like humor. When you have to explain it, it’s bad. - Cory House"
    ]
    if st.button("Generate New Quote"):
        st.success(random.choice(quotes))
    else:
        st.info("Click the button to get motivated!")

# 4. CALCULATOR
elif project == "Calculator":
    st.subheader("🧮 Simple Calculator")
    num1 = st.number_input("Enter first number:", value=0.0)
    num2 = st.number_input("Enter second number:", value=0.0)
    operation = st.selectbox("Select Operation", ["Add (+)", "Subtract (-)", "Multiply (*)", "Divide (/)"])
    
    if st.button("Calculate"):
        if operation == "Add (+)":
            st.write(f"### Result: {num1 + num2}")
        elif operation == "Subtract (-)":
            st.write(f"### Result: {num1 - num2}")
        elif operation == "Multiply (*)":
            st.write(f"### Result: {num1 * num2}")
        elif operation == "Divide (/)":
            if num2 != 0:
                st.write(f"### Result: {num1 / num2}")
            else:
                st.error("Cannot divide by zero!")

# 5. WEATHER INFO
elif project == "Weather Info":
    st.subheader("🌤️ Weather Information")
    city = st.text_input("Enter City Name:", value="Mianwali")
    if st.button("Check Weather"):
        st.write(f"### Weather in {city}")
        st.info("🌡️ Temperature: 40°C | 💨 Wind: 12 km/h | ☀️ Condition: Sunny")

st.markdown("---")
st.caption("Developed by Group 4 | Software Engineering Department")