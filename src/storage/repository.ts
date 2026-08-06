export async function getUsers() {
    try{
        const response = await fetch(`${process.env.EXPO_PUBLIC_API_URL}/users`);

        const data = await response.json();
        console.log(data);
    } catch(error){
        console.error(error);
    }
}