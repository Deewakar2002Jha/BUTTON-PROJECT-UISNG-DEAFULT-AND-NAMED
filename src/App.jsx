import React from 'react'
import DefaultExportButtonCode from './components/DefaultExport'
import {
  BlueButton,
  GreenButton,
  RedButton,
  YellowButton,
  PurpleButton,
  PinkButton,
  IndigoButton,
  TealButton,
  OrangeButton,
  BlackButton,
} from './components/NamedExport'

const App = () => {
  return (
    <>
      <DefaultExportButtonCode />
      <div className="flex flex-col items-center justify-center bg-gray-100 mb-10">
        <div className="bg-white p-8 rounded-xl shadow-xl">
          <h1 className="text-3xl font-bold text-gray-800 text-center mb-6">
            Button Example Using Named Export
          </h1>

          <div className="grid grid-cols-2 gap-4">
            <BlueButton />
            <GreenButton />
            <RedButton />
            <YellowButton />
            <PurpleButton />
            <PinkButton />
            <IndigoButton />
            <TealButton />
            <OrangeButton />
            <BlackButton />
          </div>
        </div>
      </div>
    </>
  )
}

export default App;