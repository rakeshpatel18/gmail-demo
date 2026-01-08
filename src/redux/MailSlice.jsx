import {createSlice} from '@reduxjs/toolkit'

let MailSlice=createSlice({
    name:"mail",
    initialState:
        [
            {
                "id": 1,
                "from": "google@google.com",
                "to": "user@example.com",
                "subject": "Welcome to your mailbox",
                "message": "Welcome! Your mailbox has been set up successfully.",
                "readStatus": false,
                "isTrash": false
            },
            {
                "id": 2,
                "from": "hr@company.com",
                "to": "user@example.com",
                "subject": "Interview Scheduled",
                "message": "Your interview is scheduled for Monday at 11 AM.",
                "readStatus": false,
                "isTrash": false
            },
            {
                "id": 3,
                "from": "github@noreply.com",
                "to": "user@example.com",
                "subject": "New login detected",
                "message": "A new login to your GitHub account was detected.",
                "readStatus": false,
                "isTrash": false
            },
            {
                "id": 4,
                "from": "amazon@amazon.in",
                "to": "user@example.com",
                "subject": "Order shipped",
                "message": "Your order has been shipped and will arrive soon.",
                "readStatus": false,
                "isTrash": false
            },
            {
                "id": 5,
                "from": "bank@alerts.com",
                "to": "user@example.com",
                "subject": "Transaction Alert",
                "message": "₹5,000 has been debited from your account.",
                "readStatus": false,
                "isTrash": false
            },
            {
                "id": 6,
                "from": "newsletter@netflix.com",
                "to": "user@example.com",
                "subject": "New shows this week",
                "message": "Check out the latest movies and series added this week.",
                "readStatus": false,
                "isTrash": false
            },
            {
                "id": 7,
                "from": "security@service.com",
                "to": "user@example.com",
                "subject": "Password changed",
                "message": "Your password has been changed successfully.",
                "readStatus": false,
                "isTrash": false
            },
            {
                "id": 8,
                "from": "manager@company.com",
                "to": "user@example.com",
                "subject": "Weekly report reminder",
                "message": "Please submit your weekly report before Friday.",
                "readStatus": false,
                "isTrash": false
            },
            {
                "id": 9,
                "from": "spam@offers.com",
                "to": "user@example.com",
                "subject": "Win a free phone!",
                "message": "Congratulations! You have won a brand new smartphone.",
                "readStatus": false,
                "isTrash": false
            },
            {
                "id": 10,
                "from": "support@service.com",
                "to": "user@example.com",
                "subject": "Ticket resolved",
                "message": "Your support ticket has been resolved successfully.",
                "readStatus": false,
                "isTrash": false
            }
            ],
    reducers:{
        changeReadStatus(state,action){    //action.payload=4
            state.map(item=>{
                if(item.id==action.payload){
                    item.readStatus=true;
                    return item;
                }else{
                    return item;
                }
            })
             
        },
        moveToTrash(state,action){
            state.map(item=>{
                if(item.id==action.payload){
                    item.isTrash=true;
                    return item;
                }else{
                    return item;
                }
            })

        },
        undoTrash(state,action){
            state.map(item=>{
                if(item.id==action.payload){
                    item.isTrash=false;
                    return item;
                }else{
                    return item;
                }
            })

        }

    }
})

export let {changeReadStatus,moveToTrash,undoTrash}=MailSlice.actions;
export default MailSlice.reducer;