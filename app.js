// Cấu hình Supabase trong README.md trước khi sử dụng đăng nhập.
const SUPABASE_URL = "https://hiedeagnsyiysrcpgzhd.supabase.co/rest/v1/";
const SUPABASE_ANON_KEY = "sb_publishable_6VZf_f17D9tavckw3Qxnhw_rZqSlNG1";
const configured = SUPABASE_URL.startsWith("https://") && !SUPABASE_ANON_KEY.startsWith("YOUR_");
const db = configured ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;
const $ = id => document.getElementById(id);
const quizItems = [
 {q:"I ___ from Vietnam.",a:["am","is","are"],correct:"am"},
 {q:"She ___ English every day.",a:["study","studies","studying"],correct:"studies"},
 {q:"My goal ___ IELTS 6.5.",a:["are","am","is"],correct:"is"}
];
function renderQuiz(){ $("quiz").innerHTML=quizItems.map((x,i)=>`<label>${i+1}. ${x.q}<br>${x.a.map(a=>`<label><input type="radio" name="q${i}" value="${a}">${a}</label>`).join("")}</label>`).join("");}
renderQuiz();
function showMessage(id,msg){$(id).textContent=msg;}
function setLoggedIn(user){$("authPanel").classList.toggle("hidden",!!user);$("appPanel").classList.toggle("hidden",!user);$("logoutBtn").classList.toggle("hidden",!user);$("userEmail").textContent=user?.email||"";if(user)loadProgress();}
async function loadProgress(){if(!db)return;const {data,error}=await db.from("learning_progress").select("*").eq("user_id",(await db.auth.getUser()).data.user.id).maybeSingle();if(error){showMessage("saveMsg","Chưa đọc được tiến độ: "+error.message);return;}if(data){$("lessonDone").checked=data.lesson_done||false;updateProgress();if(data.scores){for(const k of ["listening","reading","writing","speaking"]){$("in"+k[0].toUpperCase()+k.slice(1)).value=data.scores[k]??"";$(`${k}Score`).textContent=data.scores[k]??"Chưa có điểm";}}}}
function updateProgress(){const done=$("lessonDone").checked;const n=done?100:0;$("todayProgress").textContent=n+"%";$("progressBar").style.width=n+"%";}
$("lessonDone").addEventListener("change",updateProgress);
$("todayDate").textContent=new Intl.DateTimeFormat("vi-VN",{weekday:"long",day:"numeric",month:"long",year:"numeric"}).format(new Date());
$("checkQuiz").onclick=()=>{let score=0;quizItems.forEach((q,i)=>{if(document.querySelector(`input[name="q${i}"]:checked`)?.value===q.correct)score++;});showMessage("quizResult",`Bạn đúng ${score}/${quizItems.length} câu. ${score===3?"Rất tốt!":"Hãy xem lại phần bài giảng và thử lại nhé."}`);};
$("authForm").onsubmit=async e=>{e.preventDefault();if(!db){showMessage("authMsg","Cần cấu hình Supabase trước. Hãy làm theo README.md.");return;}const {data,error}=await db.auth.signInWithPassword({email:$("email").value,password:$("password").value});showMessage("authMsg",error?.message||"Đăng nhập thành công.");if(data.user)setLoggedIn(data.user);};
$("signupBtn").onclick=async()=>{if(!db){showMessage("authMsg","Cần cấu hình Supabase trước. Hãy làm theo README.md.");return;}const {data,error}=await db.auth.signUp({email:$("email").value,password:$("password").value});showMessage("authMsg",error?.message||"Kiểm tra email để xác nhận tài khoản.");if(data.user&&!data.session)showMessage("authMsg","Hãy mở email xác nhận rồi quay lại đăng nhập.");};
$("logoutBtn").onclick=async()=>{await db?.auth.signOut();setLoggedIn(null);};
$("saveProgress").onclick=async()=>{if(!db){showMessage("saveMsg","Website chưa kết nối cơ sở dữ liệu.");return;}const {data:{user}}=await db.auth.getUser();const payload={user_id:user.id,lesson_done:$("lessonDone").checked,updated_at:new Date().toISOString()};const {error}=await db.from("learning_progress").upsert(payload);showMessage("saveMsg",error?.message||"Đã lưu tiến độ vào tài khoản của bạn.");updateProgress();};
$("saveScores").onclick=async()=>{if(!db){showMessage("scoreMsg","Website chưa kết nối cơ sở dữ liệu.");return;}const {data:{user}}=await db.auth.getUser();const scores={};for(const k of ["listening","reading","writing","speaking"]){const v=$("in"+k[0].toUpperCase()+k.slice(1)).value;scores[k]=v===""?null:Number(v);$(`${k}Score`).textContent=v===""?"Chưa có điểm":v;}const {error}=await db.from("learning_progress").upsert({user_id:user.id,scores,updated_at:new Date().toISOString()});showMessage("scoreMsg",error?.message||"Đã lưu điểm 4 kỹ năng.");};
if(db){db.auth.getSession().then(({data})=>setLoggedIn(data.session?.user||null));db.auth.onAuthStateChange((_event,session)=>setLoggedIn(session?.user||null));}else{showMessage("authMsg","Website mẫu đã sẵn sàng giao diện. Cần kết nối Supabase để bật tài khoản và lưu tiến độ.");}
