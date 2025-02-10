async function getProfiles(user){
    
    if(user != null){
        console.log(user)
        const ref = doc(db, 'users', user)
        const docSnap = await getDoc(ref)
        const items = docSnap.data()
        console.log(items.profiles)
        return items.profiles
    }else{
        console.log("Loading")
    }
}

export const profiles =  await getProfiles