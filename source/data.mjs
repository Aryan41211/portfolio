// Use the confirmed public domain here, with no trailing slash.
// If this changes, update the visible portfolio address and hyperlink inside the PDF as well.
export const siteOrigin = 'https://aryankondekar.vercel.app'
export const contact = {
  name:"Aryan Nitin Kondekar", role:"Machine Learning Engineer",
  pitch:"I build search systems and test how well they work.",
  email:"aryankondekar16@gmail.com", github:"https://github.com/Aryan41211",
  linkedin:"https://www.linkedin.com/in/aryankondekar", x:"https://x.com/AryanKondekar16"
}
export const work = [
 {title:"VectorMind", repo:"VectorMind", slug:"vectormind", category:"Multimodal search",
  description:"A model I trained from scratch on a laptop to match images with captions.",
  question:"Can a model match a picture to a caption in a pool of nearly 16,000 descriptions?",
  tags:"PyTorch · Contrastive learning · Flickr30k", art:"mountain"},
 {title:"Retrieval Intelligence Platform", repo:"Retrieval-Intelligence-Platform", slug:"retrieval-intelligence-platform",category:"Search infrastructure",
  description:"A search tool that shows which passages support an answer.",
  question:"Which passage supports an answer, and when should the service run the search again?",
  tags:"Python · FastAPI · FAISS · BM25",art:"search"},
 {title:"ML Pipeline Monitor",repo:"ml-pipeline-monitor",slug:"ml-pipeline-monitor",category:"ML monitoring",
  description:"A dashboard for comparing model versions and spotting changes in incoming data.",
  question:"How much does a feature need to change before a monitoring system should raise an alert?",
  tags:"Python · Streamlit · FastAPI · Docker",art:"drift"},
 {title:"NyaySaathi",repo:"Nyaysaathi",slug:"nyaysaathi",category:"Multilingual search",
  description:"Finding the right legal procedure from a question in everyday Hinglish.",
  question:"How can a search engine match “salary nahi mila” with a procedure filed under unpaid wages?",
  tags:"Python · Django REST Framework · MPNet · FAISS", art:"language"},
 {title:"EarningsLens",repo:"EarningLens",slug:"earningslens",category:"Model evaluation",
  description:"Testing whether a model and a human reviewer agree on earnings calls.",
  question:"If a model misses a score by just one point, can it still get the direction of a trend wrong?",
  tags:"Python · Transcript analysis · Rank correlation", art:"signals"},
 {title:"Adaptive RAG",repo:"Adaptive-rag",slug:"adaptive-rag",category:"Retrieval workflows",
  description:"Deciding when to rewrite a search and when to stop trying.",
  question:"What should a search assistant do when the passages it finds still don’t answer the question?",
  tags:"FastAPI · LangGraph · Qdrant · Ollama", art:"routes"},
 {title:"EquiPilot AI",repo:"Equipilot-AI",slug:"equipilot-ai",category:"Financial data",
  description:"Keeping financial calculations separate from the written report.",
  question:"How do you keep a missing number from becoming a confident claim in a research report?",
  tags:"Python · FastAPI · LangGraph · Streamlit", art:"layers"}
]
export const featured=work.slice(0,3)
export const archive=work.slice(3)
