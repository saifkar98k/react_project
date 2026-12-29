
import { useState, useEffect } from 'react';
import './App.css';

function App() {

 
  const [searchTerm, setSearchTerm] = useState('');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

const users = [
  { id: 1, name: "Aarav Sharma", gmail: "aarav.sharma@gmail.com", age: 22, companyName: "Google" },
  { id: 2, name: "Priya Patel", gmail: "priya.patel@gmail.com", age: 25, companyName: "Microsoft" },
  { id: 3, name: "Rahul Verma", gmail: "rahul.verma@gmail.com", age: 24, companyName: "Amazon" },
  { id: 4, name: "Ananya Singh", gmail: "ananya.singh@gmail.com", age: 21, companyName: "Infosys" },
  { id: 5, name: "Arjun Mehta", gmail: "arjun.mehta@gmail.com", age: 28, companyName: "TCS" },
  { id: 6, name: "Sneha Gupta", gmail: "sneha.gupta@gmail.com", age: 23, companyName: "Wipro" },
  { id: 7, name: "Rohan Shah", gmail: "rohan.shah@gmail.com", age: 26, companyName: "Adobe" },
  { id: 8, name: "Ishita Joshi", gmail: "ishita.joshi@gmail.com", age: 22, companyName: "Meta" },
  { id: 9, name: "Karan Malhotra", gmail: "karan.malhotra@gmail.com", age: 29, companyName: "Netflix" },
  { id: 10, name: "Meera Nair", gmail: "meera.nair@gmail.com", age: 24, companyName: "Apple" },
  { id: 11, name: "Aditya Kumar", gmail: "aditya.kumar@gmail.com", age: 27, companyName: "Google" },
  { id: 12, name: "Kavya Reddy", gmail: "kavya.reddy@gmail.com", age: 23, companyName: "Microsoft" },
  { id: 13, name: "Vikram Rao", gmail: "vikram.rao@gmail.com", age: 30, companyName: "Amazon" },
  { id: 14, name: "Pooja Mishra", gmail: "pooja.mishra@gmail.com", age: 26, companyName: "Infosys" },
  { id: 15, name: "Sahil Khan", gmail: "sahil.khan@gmail.com", age: 22, companyName: "TCS" },
  { id: 16, name: "Diya Kapoor", gmail: "diya.kapoor@gmail.com", age: 21, companyName: "Wipro" },
  { id: 17, name: "Nikhil Jain", gmail: "nikhil.jain@gmail.com", age: 28, companyName: "Adobe" },
  { id: 18, name: "Riya Das", gmail: "riya.das@gmail.com", age: 25, companyName: "Meta" },
  { id: 19, name: "Manav Bansal", gmail: "manav.bansal@gmail.com", age: 24, companyName: "Netflix" },
  { id: 20, name: "Aisha Sheikh", gmail: "aisha.sheikh@gmail.com", age: 23, companyName: "Apple" },
  { id: 21, name: "Dev Patel", gmail: "dev.patel@gmail.com", age: 26, companyName: "Google" },
  { id: 22, name: "Tanya Arora", gmail: "tanya.arora@gmail.com", age: 22, companyName: "Microsoft" },
  { id: 23, name: "Yash Agarwal", gmail: "yash.agarwal@gmail.com", age: 29, companyName: "Amazon" },
  { id: 24, name: "Neha Kulkarni", gmail: "neha.kulkarni@gmail.com", age: 27, companyName: "Infosys" },
  { id: 25, name: "Kabir Sinha", gmail: "kabir.sinha@gmail.com", age: 24, companyName: "TCS" },
  { id: 26, name: "Simran Kaur", gmail: "simran.kaur@gmail.com", age: 21, companyName: "Wipro" },
  { id: 27, name: "Aman Verma", gmail: "aman.verma@gmail.com", age: 25, companyName: "Adobe" },
  { id: 28, name: "Nisha Thomas", gmail: "nisha.thomas@gmail.com", age: 28, companyName: "Meta" },
  { id: 29, name: "Varun Khanna", gmail: "varun.khanna@gmail.com", age: 23, companyName: "Netflix" },
  { id: 30, name: "Sana Mirza", gmail: "sana.mirza@gmail.com", age: 26, companyName: "Apple" },
  { id: 31, name: "Aryan Desai", gmail: "aryan.desai@gmail.com", age: 22, companyName: "Google" },
  { id: 32, name: "Mahi Chawla", gmail: "mahi.chawla@gmail.com", age: 24, companyName: "Microsoft" },
  { id: 33, name: "Krish Iyer", gmail: "krish.iyer@gmail.com", age: 27, companyName: "Amazon" },
  { id: 34, name: "Ritika Sen", gmail: "ritika.sen@gmail.com", age: 25, companyName: "Infosys" },
  { id: 35, name: "Zaid Ahmed", gmail: "zaid.ahmed@gmail.com", age: 23, companyName: "TCS" },
  { id: 36, name: "Ira Malhotra", gmail: "ira.malhotra@gmail.com", age: 21, companyName: "Wipro" },
  { id: 37, name: "Harsh Pandey", gmail: "harsh.pandey@gmail.com", age: 30, companyName: "Adobe" },
  { id: 38, name: "Tara Menon", gmail: "tara.menon@gmail.com", age: 26, companyName: "Meta" },
  { id: 39, name: "Rishabh Goel", gmail: "rishabh.goel@gmail.com", age: 28, companyName: "Netflix" },
  { id: 40, name: "Alisha Roy", gmail: "alisha.roy@gmail.com", age: 22, companyName: "Apple" },
  { id: 41, name: "Mohit Saini", gmail: "mohit.saini@gmail.com", age: 24, companyName: "Google" },
  { id: 42, name: "Sanya Bhatia", gmail: "sanya.bhatia@gmail.com", age: 27, companyName: "Microsoft" },
  { id: 43, name: "Omkar Patil", gmail: "omkar.patil@gmail.com", age: 23, companyName: "Amazon" },
  { id: 44, name: "Lavanya Rao", gmail: "lavanya.rao@gmail.com", age: 29, companyName: "Infosys" },
  { id: 45, name: "Farhan Ali", gmail: "farhan.ali@gmail.com", age: 25, companyName: "TCS" },
  { id: 46, name: "Aditi Bose", gmail: "aditi.bose@gmail.com", age: 22, companyName: "Wipro" },
  { id: 47, name: "Pranav Joshi", gmail: "pranav.joshi@gmail.com", age: 26, companyName: "Adobe" },
  { id: 48, name: "Mira Fernandes", gmail: "mira.fernandes@gmail.com", age: 24, companyName: "Meta" },
  { id: 49, name: "Dhruv Saxena", gmail: "dhruv.saxena@gmail.com", age: 28, companyName: "Netflix" },
  { id: 50, name: "Zoya Khan", gmail: "zoya.khan@gmail.com", age: 21, companyName: "Apple" },
  { id: 51, name: "Shivam Tiwari", gmail: "shivam.tiwari@gmail.com", age: 23, companyName: "Google" },
  { id: 52, name: "Ishani Ghosh", gmail: "ishani.ghosh@gmail.com", age: 25, companyName: "Microsoft" },
  { id: 53, name: "Neil D'Souza", gmail: "neil.dsouza@gmail.com", age: 27, companyName: "Amazon" },
  { id: 54, name: "Rhea Mukherjee", gmail: "rhea.mukherjee@gmail.com", age: 22, companyName: "Infosys" },
  { id: 55, name: "Akash Yadav", gmail: "akash.yadav@gmail.com", age: 29, companyName: "TCS" },
  { id: 56, name: "Myra Sethi", gmail: "myra.sethi@gmail.com", age: 24, companyName: "Wipro" },
  { id: 57, name: "Gaurav Choudhary", gmail: "gaurav.choudhary@gmail.com", age: 26, companyName: "Adobe" },
  { id: 58, name: "Kiara Paul", gmail: "kiara.paul@gmail.com", age: 23, companyName: "Meta" },
  { id: 59, name: "Abhishek Rawat", gmail: "abhishek.rawat@gmail.com", age: 28, companyName: "Netflix" },
  { id: 60, name: "Noor Fatima", gmail: "noor.fatima@gmail.com", age: 25, companyName: "Apple" },
  { id: 61, name: "Siddharth Bose", gmail: "siddharth.bose@gmail.com", age: 22, companyName: "Google" },
  { id: 62, name: "Aarohi Deshmukh", gmail: "aarohi.deshmukh@gmail.com", age: 26, companyName: "Microsoft" },
  { id: 63, name: "Rajat Malhotra", gmail: "rajat.malhotra@gmail.com", age: 30, companyName: "Amazon" },
  { id: 64, name: "Tanvi Shah", gmail: "tanvi.shah@gmail.com", age: 21, companyName: "Infosys" },
  { id: 65, name: "Imran Qureshi", gmail: "imran.qureshi@gmail.com", age: 27, companyName: "TCS" },
  { id: 66, name: "Palak Jain", gmail: "palak.jain@gmail.com", age: 24, companyName: "Wipro" },
  { id: 67, name: "Rudra Nair", gmail: "rudra.nair@gmail.com", age: 23, companyName: "Adobe" },
  { id: 68, name: "Esha Kapoor", gmail: "esha.kapoor@gmail.com", age: 28, companyName: "Meta" },
  { id: 69, name: "Parth Mehta", gmail: "parth.mehta@gmail.com", age: 25, companyName: "Netflix" },
  { id: 70, name: "Mariam Khan", gmail: "mariam.khan@gmail.com", age: 22, companyName: "Apple" },
  { id: 71, name: "Kunal Arora", gmail: "kunal.arora@gmail.com", age: 29, companyName: "Google" },
  { id: 72, name: "Anika Roy", gmail: "anika.roy@gmail.com", age: 24, companyName: "Microsoft" },
  { id: 73, name: "Samar Gupta", gmail: "samar.gupta@gmail.com", age: 26, companyName: "Amazon" },
  { id: 74, name: "Pallavi Rao", gmail: "pallavi.rao@gmail.com", age: 23, companyName: "Infosys" },
  { id: 75, name: "Rehan Siddiqui", gmail: "rehan.siddiqui@gmail.com", age: 27, companyName: "TCS" },
  { id: 76, name: "Ayesha Mir", gmail: "ayesha.mir@gmail.com", age: 21, companyName: "Wipro" },
  { id: 77, name: "Deepak Mishra", gmail: "deepak.mishra@gmail.com", age: 28, companyName: "Adobe" },
  { id: 78, name: "Sia Fernandes", gmail: "sia.fernandes@gmail.com", age: 25, companyName: "Meta" },
  { id: 79, name: "Naveen Kumar", gmail: "naveen.kumar@gmail.com", age: 22, companyName: "Netflix" },
  { id: 80, name: "Roshni Das", gmail: "roshni.das@gmail.com", age: 30, companyName: "Apple" },
  { id: 81, name: "Anshul Jain", gmail: "anshul.jain@gmail.com", age: 24, companyName: "Google" },
  { id: 82, name: "Vanya Sood", gmail: "vanya.sood@gmail.com", age: 26, companyName: "Microsoft" },
  { id: 83, name: "Tejas Kulkarni", gmail: "tejas.kulkarni@gmail.com", age: 23, companyName: "Amazon" },
  { id: 84, name: "Nandini Sen", gmail: "nandini.sen@gmail.com", age: 29, companyName: "Infosys" },
  { id: 85, name: "Asif Hussain", gmail: "asif.hussain@gmail.com", age: 25, companyName: "TCS" },
  { id: 86, name: "Jhanvi Patel", gmail: "jhanvi.patel@gmail.com", age: 22, companyName: "Wipro" },
  { id: 87, name: "Raghav Bhat", gmail: "raghav.bhat@gmail.com", age: 27, companyName: "Adobe" },
  { id: 88, name: "Elina Dutta", gmail: "elina.dutta@gmail.com", age: 21, companyName: "Meta" },
  { id: 89, name: "Pratik Sawant", gmail: "pratik.sawant@gmail.com", age: 28, companyName: "Netflix" },
  { id: 90, name: "Saira Ahmed", gmail: "saira.ahmed@gmail.com", age: 24, companyName: "Apple" },
  { id: 91, name: "Ritvik Sharma", gmail: "ritvik.sharma@gmail.com", age: 23, companyName: "Google" },
  { id: 92, name: "Amrita Nair", gmail: "amrita.nair@gmail.com", age: 27, companyName: "Microsoft" },
  { id: 93, name: "Yuvraj Singh", gmail: "yuvraj.singh@gmail.com", age: 25, companyName: "Amazon" },
  { id: 94, name: "Sakshi Verma", gmail: "sakshi.verma@gmail.com", age: 22, companyName: "Infosys" },
  { id: 95, name: "Faisal Khan", gmail: "faisal.khan@gmail.com", age: 29, companyName: "TCS" },
  { id: 96, name: "Trisha Bose", gmail: "trisha.bose@gmail.com", age: 26, companyName: "Wipro" },
  { id: 97, name: "Jay Mehta", gmail: "jay.mehta@gmail.com", age: 24, companyName: "Adobe" },
  { id: 98, name: "Amina Sheikh", gmail: "amina.sheikh@gmail.com", age: 21, companyName: "Meta" },
  { id: 99, name: "Rohan Desai", gmail: "rohan.desai@gmail.com", age: 28, companyName: "Netflix" },
  { id: 100, name: "Fatima Noor", gmail: "fatima.noor@gmail.com", age: 23, companyName: "Apple" }
];



  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container">

      <h1>Users List</h1>

      <input
        type="text"
        placeholder="Search user"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      
   <div className='user-container'>
      {filteredUsers.length > 0 ? (

        filteredUsers.map((user) => (
         
          <div className='user' key={user.id}>
            <h3>{user.name}</h3>
           
            <p>Age:{user.age}</p>
            
             <h3>company:{user.companyName}</h3>
              <p>Gmail:{user.gmail}</p>
          </div>
        )
        )
          

      ) : (

        <p>No users found</p>

      )}
      </div>

    </div>
  
  );
}

export default App;
