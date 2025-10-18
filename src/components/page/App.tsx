import { Button, HeroUIProvider } from '@heroui/react'

function App() {
  return (
    <HeroUIProvider>
      <Button color="primary">Press me</Button>
    </HeroUIProvider>
  )
}

export default App
