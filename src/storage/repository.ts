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