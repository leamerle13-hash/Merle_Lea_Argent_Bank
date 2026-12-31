import Account from '../components/Account'
import { useSelector } from 'react-redux'

const User = () => {
    const accounts = [
        {
            id: 1,
            title: 'Argent Bank Checking (x8349)',
            amount: '$2,082.79',
            description: 'Available Balance',
        },
        {
            id: 2,
            title: 'Argent Bank Savings (x6712)',
            amount: '$10,928.42',
            description: 'Available Balance',
        },
        {
            id: 3,
            title: 'Argent Bank Credit Card (x8349)',
            amount: '$184.30',
            description: 'Current Balance',
        },
    ]

    const user = useSelector((state) => state.user.user)
    console.log(user.firstName);
    

    const accountsDisplay = accounts.map((account) => {
        return (
            <Account
                key={account.id}
                title={account.title}
                amount={account.amount}
                description={account.description}
            />
        )
    })

    return (
        <main className="main bg-dark">
            <div className="header">
                <h1>Welcome back</h1>
                <h2>{user.firstName} {user.lastName}</h2>
                <button className="edit-button">Edit Name</button>
            </div>

            <h2 className="sr-only">Accounts</h2>

            <section>
                {accountsDisplay}
            </section>
        </main>
    )
}

export default User