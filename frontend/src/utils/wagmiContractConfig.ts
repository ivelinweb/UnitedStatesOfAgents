import NetworkState from "./NetworkState.json"
import USA from "./USA.json"

export const networkStateContractConfig = {
    address: '0x5CFa6EbCb141075F478b3B8139719124D15a7eF8', // Sei NetworkState
    abi: NetworkState.abi,
} as const

export const tokenContractConfig = {
    address: '0x1134787CAbb3B078AFaa28c4dfA2cbC236b8C6A9', // Sei USA token
    abi: USA.abi,
} as const