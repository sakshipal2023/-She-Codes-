<!DOCTYPE html> 
<html>
<head>
    <title>Student_Studios Platform</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <style>
        :root {
            --primary: #6c5ce7;
            --secondary: #00cec9;
            --bg: #0f1220;
            --card: rgba(255,255,255,0.14);
            --glass: blur(14px);
            --text: #f5f6fa;
        }

        * { box-sizing: border-box; }

        body {
            font-family: "Segoe UI", system-ui, sans-serif;
            background: radial-gradient(circle at top, #1b1f3b, #0b0e1a);
            margin: 0;
            min-height: 100vh;
            color: var(--text);
        }

        header {
            padding: 30px 20px;
            background: linear-gradient(270deg, var(--primary), var(--secondary));
            background-size: 400% 400%;
            animation: gradientMove 8s ease infinite;
            box-shadow: 0 15px 40px rgba(0,0,0,0.5);
            text-align: center;
        }

        @keyframes gradientMove {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
        }

        .logo {
            width: 70px;
            height: 70px;
            border-radius: 50%;
            object-fit: cover;
            box-shadow: 0 10px 25px rgba(0,0,0,0.4);
            animation: float 4s ease-in-out infinite;
        }

        @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-8px); }
        }

        h1 { margin: 10px 0 5px; }
        p { margin: 0; opacity: 0.9; }

        .container {
            width: 95%;
            max-width: 950px;
            margin: 40px auto;
            display: grid;
            gap: 30px;
        }

        .section {
            background: var(--card);
            backdrop-filter: var(--glass);
            padding: 30px;
            border-radius: 20px;
            box-shadow: 0 25px 50px rgba(0,0,0,0.45);
            transition: 0.3s ease;
        }

        .section:hover {
            transform: translateY(-4px);
        }

        h2 {
            margin-bottom: 15px;
            color: #dfe6ff;
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 12px;
        }

        input, textarea {
            width: 100%;
            padding: 13px 15px;
            border-radius: 12px;
            border: none;
            outline: none;
            background: rgba(255,255,255,0.18);
            color: white;
        }

        input:focus, textarea:focus {
            box-shadow: 0 0 0 2px var(--secondary);
        }

        button {
            width: 100%;
            padding: 14px;
            border: none;
            border-radius: 14px;
            background: linear-gradient(135deg, var(--primary), var(--secondary));
            color: white;
            font-size: 15px;
            cursor: pointer;
            transition: 0.3s ease;
            margin-top: 10px;
        }

        button:hover {
            transform: scale(1.03);
            box-shadow: 0 12px 30px rgba(108,92,231,0.6);
        }

        ul {
            list-style: none;
            padding: 0;
            display: grid;
            gap: 12px;
            margin-top: 15px;
        }

        li {
            background: rgba(255,255,255,0.12);
            padding: 16px;
            border-radius: 14px;
            transition: 0.3s ease;
            border-left: 4px solid var(--secondary);
        }

        li:hover {
            transform: translateY(-4px);
            background: rgba(255,255,255,0.18);
        }

        a {
            color: var(--secondary);
            font-weight: 600;
        }

        .toast {
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: linear-gradient(135deg, var(--primary), var(--secondary));
            color: white;
            padding: 14px 18px;
            border-radius: 12px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.4);
            opacity: 0;
            transform: translateY(20px);
            transition: 0.4s ease;
            pointer-events: none;
        }

        .toast.show {
            opacity: 1;
            transform: translateY(0);
        }

        .loader span {
            display: inline-block;
            width: 8px;
            height: 8px;
            background: var(--secondary);
            border-radius: 50%;
            animation: bounce 1.4s infinite ease-in-out both;
        }

        @keyframes bounce {
            0%, 80%, 100% { transform: scale(0); }
            40% { transform: scale(1); }
        }
    </style>
</head>

<body>

<header>
    <img src="https://cdn-icons-png.flaticon.com/512/3135/3135755.png" class="logo">
    <h1>Student_Studios</h1>
    <p>MS Ramaiah College of Arts, Science & Commerce</p>
</header>

<div class="container">

    <div class="section">
        <h2>✨ Register</h2>
        <div class="grid">
            <input type="text" id="name" placeholder="Full Name">
            <input type="email" id="email" placeholder="Email">
            <input type="password" id="password" placeholder="Password">
        </div>
        <button onclick="registerUser()">Create Account</button>
    </div>

    <div class="section">
        <h2>📤 Upload Resource</h2>
        <div class="grid">
            <input type="text" id="title" placeholder="Title">
            <input type="text" id="subject" placeholder="Subject">
            <input type="text" id="semester" placeholder="Semester">
            <input type="number" id="uploaded_by" placeholder="User ID">
        </div>
        <textarea id="description" placeholder="Short description"></textarea>
        <input type="text" id="file_url" placeholder="File URL">
        <button onclick="addResource()">Upload Resource</button>
    </div>

    <div class="section">
        <h2>📚 Available Resources</h2>
        <button onclick="getResources()">Load Resources</button>
        <ul id="resourceList"></ul>
    </div>

</div>

<div class="toast" id="toast"></div>

<script>
    function showToast(msg) {
        const toast = document.getElementById("toast");
        toast.innerText = msg;
        toast.classList.add("show");
        setTimeout(() => toast.classList.remove("show"), 2500);
    }

    function registerUser() {
        fetch("http://localhost:3000/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name: name.value,
                email: email.value,
                password: password.value
            })
        })
        .then(res => res.json())
        .then(data => showToast(data.message || "Registered successfully"))
        .catch(() => showToast("Registration failed"));
    }

    function addResource() {
        fetch("http://localhost:3000/addResource", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                title: title.value,
                description: description.value,
                subject: subject.value,
                semester: semester.value,
                file_url: file_url.value,
                uploaded_by: uploaded_by.value
            })
        })
        .then(res => res.json())
        .then(data => showToast(data.message || "Uploaded successfully"))
        .catch(() => showToast("Upload failed"));
    }

    function getResources() {
        fetch("http://localhost:3000/resources")
        .then(res => res.json())
        .then(data => {
            const list = document.getElementById("resourceList");
            list.innerHTML = "";
            data.forEach(r => {
                const li = document.createElement("li");
                li.innerHTML = `
                    <strong>${r.title}</strong><br>
                    ${r.description}<br>
                    <small>${r.subject} | Semester ${r.semester}</small><br>
                    <a href="${r.file_url}" target="_blank">Open File</a>
                `;
                list.appendChild(li);
            });
        })
        .catch(() => showToast("Failed to load resources"));
    }
</script>

</body>
</html>
