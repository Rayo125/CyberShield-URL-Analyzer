function analyzeURL(){
    let url = document.getElementById("urlInput").value;
    
    let score = 0;
    let findings = [];

    if (url.startsWith("http://")) {
        score += 30;
        findings.push("Insecure HTTP detected");
    }

    if(url.length > 60){
        score +=60;
        findings.push("URL excessively long");
    }

    let suspiciousWords = [
        "login",
        "verify",
        "bank",
        "secure",
        "prize",
        "winner",
        "free",
    ];

    suspiciousWords.forEach(word =>{
        if(url.toLowerCase().includes(word)){
            score += 10;
            findings.push("Suspicious keyword:" + word);
        }
    });

    const trustedDomains = [
        "github.com",
        "google.com",
        "facebook.com",
        "amazon.com",
        "openai.com",
    ];

    let domain = "";

    try{
        domain = new URL(url).hostname;
    }
    catch(e){
        domain = url;
    }

    domain = domain.replace("www.", "");

    if(!trustedDomains.includes(domain)){
        score += 10;
        findings.push("Untrusted domain: " + domain);
    }
    else{
        findings.push("Trusted domain: " + domain);
    }

    let level = "";

    if(score < 30){
        level = "SAFE";
    }
    else if(score < 60){
        level = "SUSPICIOUS";
    }
    else{
        level = "DANGEROUS";
    }

    let recommendation = "";

    if(level === "SAFE"){
        recommendation = "URL appears relatively safe.";
    }
    else if(level === "SUSPICIOUS"){
        recommendation = "Proceed carefully and verify domain ownership.";
    }
    else{
        recommendation = "Avoid entering credentials and proceed with caution.";
    }
    document.getElementById("result").innerHTML = "Scanning URL...";
    setTimeout(() => {
        document.getElementById("result").innerHTML = "Checking Protocol...";
    },500);
    setTimeout(() => {
        document.getElementById("result").innerHTML = "Checking Domain Structure...";
    },1000);
    setTimeout(() => {
        document.getElementById("result").innerHTML = "Checking Threat Indicators...";
    }, 1500);



    setTimeout(() => {
        document.getElementById("result").innerHTML = `
        <h2>Threat Score: ${score}/100</h2>
        <h3>${level}</h3>
        <h3>${recommendation}</h3>
        <p>${recommendation}</p>
        <p>${"<ul><li>" + findings.join("</li><li>")+ "</li></ul>"}</p>
        `;
    }, 2500);

    let bar = document.getElementById("threatBar");
    bar.style.width = score + "%";
    document.getElementById("scoreText").innerHTML = "Threat Score: " + score + "/100";

    if(score < 30){
        bar.style.backgroundColor = "green";
    }
    else if(score < 60){
        bar.style.backgroundColor = "orange";
    }
    else{
        bar.style.backgroundColor = "red";
    }

    function downloadReport(){

        let content = document.getElementById("result").innerText;

    let blob = new Blob([content], { type: "text/plain" });

    let link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "CyberShield_Report.txt";
    link.click();
    }
}

const text = "CyberShield URL Analyzer";
 let i = 0;

    function typeWriter(){
        if(i < text.length){
            document.getElementById("title").innerHTML += text.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    }

    window.onload = typeWriter;
