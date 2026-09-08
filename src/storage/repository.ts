/**
 * This function works to get all users, need to make it take in the id of the currently logged in user
 */
export async function getUsers() {
    try{
        const response = await fetch(`${process.env.EXPO_PUBLIC_API_URL}/users`);

        const data = await response.json();
        console.log(data);
    } catch(error){
        console.error(error);
    }
}

export async function testAPI() {
    try{
        const response = await fetch(`${process.env.EXPO_PUBLIC_API_URL}/test`);
        console.log("TEST");
        const data = await response.json();
        console.log(data);
    } catch(error){
        console.error(error);
    }
}

export async function createUser(userName: string, userEmail: string, userPassword: string) {
    try {
        console.log(userPassword);
        const response = await fetch(`${process.env.EXPO_PUBLIC_API_URL}/users`, {
            method: 'POST',
            headers: {
                    'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name: userName,
                email: userEmail,
                password: userPassword
            })
        });
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error(error);
    }
}

export async function signOn(userName: string, userPassword: string){
    try{
        const response = await fetch(`${process.env.EXPO_PUBLIC_API_URL}/login`, {
            method: 'POST',
            headers:{
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name: userName,
                password: userPassword
            })
        });
        const data = await response.json();
        console.log(data);
        return data;
    } catch(e){
        console.error(e);
        return e;
    }
}

export async function addShift(title: string, date: Date, startTime: Date, endTime: Date){
    try{
        const response = await fetch(`${process.env.EXPO_PUBLIC_API_URL}/newshift`, {
            method: 'POST',
            headers:{
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                title: title,
                date: date,
                start_time: startTime,
                end_time: endTime
            })
        });
        const data = await response.json();
        console.log(data);
        return data;
    } catch(e){
        console.error(e);
        return e;
    }
}