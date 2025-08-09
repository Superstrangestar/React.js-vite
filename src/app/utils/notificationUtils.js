import Store, { globalActions } from '@store'

export const showNotification = (message, variant) => {
    Store.dispatch(globalActions.setNotification({ message, variant }))
}