import { useState } from "react";
import "./App.css";

function App() {

  const [post, setPost] = useState("");
  const [selectedPlatforms, setSelectedPlatforms] = useState([]);
  const [media, setMedia] = useState(null);
  const [message, setMessage] = useState("");

  const [drafts, setDrafts] = useState([]);
  const [editingId, setEditingId] = useState(null);


  const platforms = {
    Twitter: {
      limit: 280,
      media: ["image", "video"],
    },

    Facebook: {
      limit: 63206,
      media: ["image", "video"],
    },

    Instagram: {
      limit: 2200,
      media: ["image"],
    },

    LinkedIn: {
      limit: 3000,
      media: ["image", "video"],
    },
  };


  const handlePlatformChange = (platform) => {

    if (selectedPlatforms.includes(platform)) {

      setSelectedPlatforms(
        selectedPlatforms.filter(
          (item) => item !== platform
        )
      );

    } else {

      setSelectedPlatforms([
        ...selectedPlatforms,
        platform
      ]);

    }
  };


  const handleMediaChange = (e) => {

    const file = e.target.files[0];

    if(file){

      setMedia({

        file,

        preview:
          URL.createObjectURL(file),

        type:
          file.type.startsWith("image")
          ? "image"
          : "video"

      });

    }

  };


  const hasErrors = selectedPlatforms.some(
    (platform)=>{

      const limit =
        platforms[platform].limit;


      const mediaValid =
        !media ||
        platforms[platform]
        .media
        .includes(media.type);


      return (
        post.length > limit ||
        !mediaValid
      );

    }
  );



  const saveDraft = () => {


    if(!post.trim()){

      setMessage(
        "⚠ Write something before saving."
      );

      return;

    }



    if(editingId !== null){


      setDrafts(

        drafts.map((draft)=>


          draft.id === editingId

          ?

          {

            ...draft,

            content:post,

            platforms:selectedPlatforms,

            media:media

          }

          :

          draft

        )

      );


      setEditingId(null);

      setMessage(
        "✏ Draft updated successfully."
      );


    }


    else{


      const newDraft = {

        id:Date.now(),

        content:post,

        platforms:selectedPlatforms,

        media:media

      };


      setDrafts(
        [
          newDraft,
          ...drafts
        ]
      );


      setMessage(
        "💾 Draft saved successfully."
      );

    }


    setPost("");

    setSelectedPlatforms([]);

    setMedia(null);

  };



  const editDraft = (draft)=>{


    setPost(
      draft.content
    );


    setSelectedPlatforms(
      draft.platforms
    );


    setMedia(
      draft.media
    );


    setEditingId(
      draft.id
    );


    setMessage(
      "✏ Editing draft..."
    );


  };


  const deleteDraft = (id)=>{


    setDrafts(

      drafts.filter(
        (draft)=>
        draft.id !== id
      )

    );


    setMessage(
      "🗑 Draft deleted."
    );

  };
    const handlePublish = () => {

    if(selectedPlatforms.length === 0){

      setMessage(
        "⚠ Please select at least one platform."
      );

      return;

    }


    if(hasErrors){

      setMessage(
        "❌ Please fix validation errors before publishing."
      );

      return;

    }


    setMessage(
      "✅ Post published successfully!"
    );


    setPost("");

    setSelectedPlatforms([]);

    setMedia(null);

  };


  return (

    <div className="container">


      <h1>
        🚀 Social Media Post Composer
      </h1>


      <p className="subtitle">
        Create once, publish everywhere.
      </p>



      <textarea

        placeholder="What's on your mind?"

        value={post}

        onChange={(e)=>
          setPost(e.target.value)
        }

      />



      <p

        className={
          post.length > 250
          ?
          "counter warning-counter"
          :
          "counter"
        }

      >

        Characters: {post.length}

      </p>





      <div className="platform-section">


        <h3>
          🌐 Select Platforms
        </h3>



        {
          Object.keys(platforms).map(
            (platform)=>(


              <label
                className="platform-card"
                key={platform}
              >


                <input

                  type="checkbox"

                  checked={
                    selectedPlatforms.includes(
                      platform
                    )
                  }

                  onChange={()=>
                    handlePlatformChange(
                      platform
                    )
                  }

                />


                {platform}


              </label>


            )
          )
        }


      </div>





      <div className="upload-section">


        <h3>
          📷 Attach Media
        </h3>



        <input

          type="file"

          accept="image/*,video/*"

          onChange={handleMediaChange}

        />



        {
          media &&

          <div className="preview">


            <p>
              <strong>
                {media.file.name}
              </strong>
            </p>



            {

              media.type === "image"

              ?

              <img

                src={media.preview}

                alt="preview"

              />

              :

              <video controls>

                <source

                  src={media.preview}

                  type={media.file.type}

                />

              </video>

            }


          </div>

        }


      </div>





      <div className="validation">


        <h3>
          📊 Validation
        </h3>



        {

          selectedPlatforms.length === 0

          ?

          <p>
            Select platforms to validate your post.
          </p>


          :


          selectedPlatforms.map(
            (platform)=>{


              const limit =
                platforms[platform].limit;


              const remaining =
                limit - post.length;



              const mediaValid =
                !media ||
                platforms[platform]
                .media
                .includes(media.type);



              return (


                <div

                  className="card"

                  key={platform}

                >


                  <h4>
                    📱 {platform}
                  </h4>



                  <p>

                    Characters:

                    {" "}

                    {post.length}/{limit}

                  </p>



                  {

                    remaining >= 0

                    ?

                    <p className="success">

                      ✔ Remaining:
                      {" "}
                      {remaining}

                    </p>


                    :


                    <p className="error">

                      ✖ Exceeded by:
                      {" "}
                      {-remaining}

                    </p>

                  }




                  {

                    media &&

                    (

                      mediaValid

                      ?

                      <p className="success">

                        ✔ Media Supported

                      </p>


                      :


                      <p className="error">

                        ✖ Media Not Supported

                      </p>

                    )

                  }



                </div>


              );

            }

          )

        }


      </div>






      <div className="button-group">


        <button

          className="draft-btn"

          onClick={saveDraft}

        >

          💾

          {" "}

          {
            editingId
            ?
            "Update Draft"
            :
            "Save Draft"
          }


        </button>





        <button

          onClick={handlePublish}

          disabled={
            hasErrors ||
            selectedPlatforms.length === 0
          }

        >

          🚀 Publish Post

        </button>


      </div>






      <div className="draft-section">


        <h2>
          📝 Saved Drafts
        </h2>




        {

          drafts.length === 0

          ?

          <p>
            No drafts available.
          </p>


          :



          drafts.map(
            (draft)=>(


              <div

                className="draft-card"

                key={draft.id}

              >


                <p>
                  {draft.content}
                </p>



                <small>

                  Platforms:

                  {" "}

                  {
                    draft.platforms.length
                    ?
                    draft.platforms.join(", ")
                    :
                    " None"
                  }

                </small>




                <div>


                  <button

                    onClick={()=>
                      editDraft(draft)
                    }

                  >

                    ✏ Edit

                  </button>



                  <button

                    onClick={()=>
                      deleteDraft(draft.id)
                    }

                  >

                    🗑 Delete

                  </button>



                </div>


              </div>


            )

          )

        }


      </div>





      {

        message &&

        <p className="message">

          {message}

        </p>

      }


    </div>

  );

}


export default App;

  
