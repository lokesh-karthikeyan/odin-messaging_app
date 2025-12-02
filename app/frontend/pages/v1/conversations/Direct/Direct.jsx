import SignedInLayout from "../../../../layouts/SignedInLayout/SignedInLayout";

const Direct = () => {
  return (
    <div>
      <h2>Conversations</h2>
    </div>
  )
}

Direct.layout = (page) => <SignedInLayout>{page}</SignedInLayout>

export default Direct
